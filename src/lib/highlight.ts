import hljs from 'highlight.js';

const LANG_ALIASES: Record<string, string> = {
  hcl: 'ini',
  terraform: 'ini',
  tf: 'ini',
  ps1: 'powershell',
  ps: 'powershell',
  pwsh: 'powershell',
  sh: 'bash',
  shell: 'bash',
  html: 'xml',
  js: 'javascript',
  ts: 'typescript',
  text: 'plaintext',
  txt: 'plaintext',
};

const DISPLAY_NAMES: Record<string, string> = {
  hcl: 'HCL / Terraform',
  terraform: 'Terraform',
  powershell: 'PowerShell',
  bash: 'Bash',
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  json: 'JSON',
  yaml: 'YAML',
  sql: 'SQL',
  python: 'Python',
  csharp: 'C#',
  plaintext: 'Código',
};

function decodeEntities(str: string): string {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, '&');
}

export function highlightArticleHtml(html: string): string {
  if (!html) return '';
  return html.replace(
    /<pre[^>]*>\s*<code(?:\s+class="language-([^"]+)")?[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi,
    (_match, rawLang: string | undefined, rawCode: string) => {
      const origLang = (rawLang || 'plaintext').trim().toLowerCase();
      const mapped = LANG_ALIASES[origLang] || origLang;
      const decoded = decodeEntities(rawCode.replace(/^\r?\n|\r?\n$/g, ''));

      let highlighted: string;
      let usedLang = mapped;
      if (hljs.getLanguage(mapped)) {
        highlighted = hljs.highlight(decoded, { language: mapped, ignoreIllegals: true }).value;
      } else {
        const auto = hljs.highlightAuto(decoded);
        highlighted = auto.value;
        usedLang = auto.language || 'plaintext';
      }

      const label = DISPLAY_NAMES[origLang] || DISPLAY_NAMES[usedLang] || origLang.toUpperCase();

      return (
        `<div class="code-block">` +
        `<div class="code-block-header">` +
        `<span class="code-lang">${label}</span>` +
        `<button type="button" class="code-copy-btn">Copiar</button>` +
        `</div>` +
        `<pre><code class="hljs language-${usedLang}">${highlighted}</code></pre>` +
        `</div>`
      );
    }
  );
}
