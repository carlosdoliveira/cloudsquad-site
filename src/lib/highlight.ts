import hljs from 'highlight.js';

// Gramática customizada de primeira classe para Terraform / HCL
if (!hljs.getLanguage('terraform')) {
  hljs.registerLanguage('terraform', (h) => ({
    name: 'Terraform',
    aliases: ['hcl', 'tf', 'tfvars'],
    keywords: {
      keyword:
        'resource data variable output module provider terraform locals backend required_providers required_version lifecycle dynamic for_each count depends_on for in if else',
      literal: 'true false null',
      built_in:
        'var local module each self path count merge concat flatten distinct lookup try coalesce can length keys values join split format jsonencode jsondecode templatefile filebase64 base64encode cidrsubnet',
    },
    contains: [
      h.HASH_COMMENT_MODE,
      h.C_LINE_COMMENT_MODE,
      h.C_BLOCK_COMMENT_MODE,
      {
        className: 'string',
        begin: '"',
        end: '"',
        contains: [
          h.BACKSLASH_ESCAPE,
          {
            className: 'subst',
            begin: '\\$\\{',
            end: '\\}',
            keywords: 'var local module each self count true false null',
          },
        ],
      },
      {
        className: 'string',
        begin: '<<-?[A-Z_]+',
        end: '^[ \\t]*[A-Z_]+$',
      },
      {
        className: 'number',
        begin: '\\b\\d+(\\.\\d+)?\\b',
      },
      {
        className: 'attr',
        begin: '\\b[a-zA-Z_][a-zA-Z0-9_-]*(?=\\s*=)',
      },
      {
        className: 'title.class',
        begin: '\\b(azurerm|azuread|azapi|aws|google|kubernetes|helm|random|null|local|tls)_[a-zA-Z0-9_]+\\b',
      },
    ],
  }));
}

const LANG_ALIASES: Record<string, string> = {
  hcl: 'terraform',
  tf: 'terraform',
  tfvars: 'terraform',
  ps1: 'powershell',
  ps: 'powershell',
  pwsh: 'powershell',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  azcli: 'bash',
  html: 'xml',
  yml: 'yaml',
  js: 'javascript',
  ts: 'typescript',
  kql: 'sql',
  bicep: 'terraform',
  text: 'plaintext',
  txt: 'plaintext',
};

const DISPLAY_NAMES: Record<string, string> = {
  hcl: 'HCL',
  terraform: 'Terraform',
  tfvars: 'Terraform (.tfvars)',
  bicep: 'Bicep',
  powershell: 'PowerShell',
  bash: 'Bash',
  azcli: 'Azure CLI',
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  json: 'JSON',
  yaml: 'YAML',
  sql: 'SQL',
  kql: 'KQL',
  python: 'Python',
  csharp: 'C#',
  dockerfile: 'Dockerfile',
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
    /<pre([^>]*)>\s*<code(?:\s+class="([^"]+)")?[^>]*>([\s\S]*?)<\/code>\s*<\/pre>/gi,
    (_match, preAttrs: string, codeClass: string | undefined, rawCode: string) => {
      const dataLangMatch = preAttrs.match(/data-lang=["']([^"']+)["']/i);
      const classLangMatch = (codeClass || '').match(/(?:language-|lang-)([a-z0-9_+-]+)/i);
      const bareClass = (codeClass || '').trim().split(/\s+/)[0]?.toLowerCase() || '';
      const origLang = (
        dataLangMatch?.[1] ||
        classLangMatch?.[1] ||
        (LANG_ALIASES[bareClass] || DISPLAY_NAMES[bareClass] ? bareClass : 'plaintext')
      ).trim().toLowerCase();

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
        `<div class="code-block" data-lang="${origLang}">` +
        `<div class="code-block-header">` +
        `<span class="code-lang"><span class="code-dot" aria-hidden="true"></span>${label}</span>` +
        `<button type="button" class="code-copy-btn">Copiar</button>` +
        `</div>` +
        `<pre><code class="hljs language-${usedLang}">${highlighted}</code></pre>` +
        `</div>`
      );
    }
  );
}
