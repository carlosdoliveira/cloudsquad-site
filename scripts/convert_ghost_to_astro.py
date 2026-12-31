#!/usr/bin/env python3
"""
Converte posts publicados do dump SQL do Ghost 5.x para Astro Content Collections (Markdown).
Também copia apenas as imagens referenciadas pelos posts (ignorando thumbnails em size/).
"""
import gzip
import html
import os
import re
import shutil
from collections import defaultdict
from html.parser import HTMLParser
from pathlib import Path

BACKUP_DIR = Path(os.path.expanduser("~/Downloads/cloudsquad"))
SQL_GZ = BACKUP_DIR / "database" / "ghost-20261231T021549Z.sql.gz"
CONTENT_IMAGES = BACKUP_DIR / "content" / "images"

SITE_DIR = Path("/home/carlosoliveira/.gemini/antigravity/scratch/cloudsquad-site")
POSTS_OUT = SITE_DIR / "src" / "content" / "posts"
IMAGES_OUT = SITE_DIR / "public" / "images"


def load_table(table: str):
    in_create = False
    cols = []
    insert_lines = []
    with gzip.open(SQL_GZ, "rt", encoding="utf-8", errors="replace") as f:
        for line in f:
            if line.startswith(f"CREATE TABLE `{table}`"):
                in_create = True
                continue
            if in_create:
                if line.startswith(")"):
                    in_create = False
                else:
                    m = re.match(r"\s*`([^`]+)`", line)
                    if m:
                        cols.append(m.group(1))
            if line.startswith(f"INSERT INTO `{table}` VALUES"):
                insert_lines.append(line)
    rows = []
    for line in insert_lines:
        rows.extend(parse_sql_values(line))
    return [dict(zip(cols, r)) for r in rows if len(r) == len(cols)]


def parse_sql_values(line: str):
    idx = line.find("VALUES ")
    if idx == -1:
        return []
    s = line[idx + 7 :].rstrip().rstrip(";")
    rows = []
    i, n = 0, len(s)
    while i < n:
        if s[i] == "(":
            i += 1
            row = []
            while i < n:
                if s[i] == "'":
                    i += 1
                    buf = []
                    while i < n:
                        ch = s[i]
                        if ch == "\\" and i + 1 < n:
                            nxt = s[i + 1]
                            buf.append(
                                {"n": "\n", "r": "\r", "t": "\t", "\\": "\\", "'": "'", '"': '"'}.get(nxt, nxt)
                            )
                            i += 2
                        elif ch == "'":
                            i += 1
                            break
                        else:
                            buf.append(ch)
                            i += 1
                    row.append("".join(buf))
                elif s[i : i + 4] == "NULL":
                    row.append(None)
                    i += 4
                else:
                    start = i
                    while i < n and s[i] not in ",)":
                        i += 1
                    row.append(s[start:i])
                if i < n and s[i] == ",":
                    i += 1
                elif i < n and s[i] == ")":
                    i += 1
                    rows.append(row)
                    break
        else:
            i += 1
    return rows


def normalize_ghost_urls(text: str) -> str:
    if not text:
        return ""
    text = text.replace("__GHOST_URL__/content/images/", "/images/")
    text = re.sub(r"https?://(?:www\.)?cloudsquad\.com\.br/content/images/", "/images/", text)
    text = text.replace("__GHOST_URL__/", "/")
    return text


def yaml_quote(val: str) -> str:
    if val is None:
        return '""'
    cleaned = str(val).replace("\r\n", " ").replace("\n", " ").strip()
    cleaned = cleaned.replace("\\", "\\\\").replace('"', '\\"')
    return f'"{cleaned}"'


def copy_referenced_image(rel_url: str, copied: set, missing: list):
    if not rel_url or not rel_url.startswith("/images/"):
        return rel_url
    sub = rel_url[len("/images/") :].split("?")[0].split("#")[0]
    if sub.startswith("size/"):
        # Remove size/wXXXX/ prefix when possible
        parts = sub.split("/", 2)
        if len(parts) == 3:
            sub = parts[2]
            rel_url = f"/images/{sub}"
    src = CONTENT_IMAGES / sub
    dst = IMAGES_OUT / sub
    if src.is_file():
        if sub not in copied:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)
            copied.add(sub)
    else:
        missing.append(sub)
    return rel_url


def main():
    if POSTS_OUT.exists():
        shutil.rmtree(POSTS_OUT)
    POSTS_OUT.mkdir(parents=True, exist_ok=True)
    if IMAGES_OUT.exists():
        shutil.rmtree(IMAGES_OUT)
    IMAGES_OUT.mkdir(parents=True, exist_ok=True)

    print("Lendo tabelas do dump SQL...")
    posts = load_table("posts")
    tags = load_table("tags")
    posts_tags = load_table("posts_tags")

    tag_by_id = {t["id"]: t["name"] for t in tags if t.get("id") and t.get("name")}
    tags_for_post = defaultdict(list)
    for pt in sorted(posts_tags, key=lambda x: int(x.get("sort_order") or 0)):
        pid, tid = pt.get("post_id"), pt.get("tag_id")
        if pid and tid in tag_by_id:
            tags_for_post[pid].append(tag_by_id[tid])

    pub_posts = [p for p in posts if p.get("type") == "post" and p.get("status") == "published"]
    pub_posts.sort(key=lambda p: p.get("published_at") or "", reverse=True)

    copied_images = set()
    missing_images = []
    converted = 0

    for p in pub_posts:
        slug = (p.get("slug") or f"post-{converted}").strip()
        title = p.get("title") or slug
        raw_html = p.get("html") or ""
        norm_html = normalize_ghost_urls(raw_html)

        # Extrair descrição/excerpt
        desc = p.get("custom_excerpt") or p.get("meta_description") or p.get("plaintext") or ""
        desc = re.sub(r"\s+", " ", desc).strip()
        if len(desc) > 220:
            desc = desc[:217].rsplit(" ", 1)[0] + "..."

        pub_date = (p.get("published_at") or "2020-01-01 00:00:00")[:10]
        upd_date = (p.get("updated_at") or pub_date)[:10]

        feat = normalize_ghost_urls(p.get("feature_image") or "")
        feat = copy_referenced_image(feat, copied_images, missing_images)

        # Localizar e copiar imagens inline referenciadas no HTML
        def repl_img(m):
            url = m.group(1)
            fixed = copy_referenced_image(url, copied_images, missing_images)
            return f'src="{fixed}"'

        norm_html = re.sub(r'src="(/images/[^"]+)"', repl_img, norm_html)

        # Limpar srcset antigo apontando para /images/size/...
        norm_html = re.sub(r'\s+srcset="[^"]*"', "", norm_html)

        post_tags = tags_for_post.get(p["id"], [])
        if not post_tags:
            post_tags = ["Cloud"]

        tags_yaml = "\n".join(f"  - {yaml_quote(t)}" for t in post_tags)
        feat_line = f'featureImage: {yaml_quote(feat)}\n' if feat else ""

        frontmatter = (
            "---\n"
            f"title: {yaml_quote(title)}\n"
            f"description: {yaml_quote(desc)}\n"
            f"pubDate: {pub_date}\n"
            f"updatedDate: {upd_date}\n"
            f"slug: {yaml_quote(slug)}\n"
            f"{feat_line}"
            f"tags:\n{tags_yaml}\n"
            "draft: false\n"
            "---\n\n"
        )

        # Usar HTML puro dentro do Markdown (renderizado nativamente pelo Astro/Remark sem quebrar cards/code blocks do Ghost!)
        out_file = POSTS_OUT / f"{slug}.md"
        out_file.write_text(frontmatter + norm_html.strip() + "\n", encoding="utf-8")
        converted += 1

    total_bytes = sum(f.stat().st_size for f in IMAGES_OUT.rglob("*") if f.is_file())
    total_mb = total_bytes / (1024 * 1024)
    print(f"OK! {converted} posts publicados convertidos para {POSTS_OUT}")
    print(f"Imagens copiadas (apenas referenciadas): {len(copied_images)} arquivos ({total_mb:.1f} MB)")
    if missing_images:
        print(f"Imagens ausentes (apenas aviso): {len(set(missing_images))}")


if __name__ == "__main__":
    main()
