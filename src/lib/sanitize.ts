const ALLOWED_TAGS = new Set([
  "a",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "br",
  "p",
  "ul",
  "ol",
  "li",
  "h1",
  "h2",
  "h3",
  "h4",
  "blockquote",
  "hr",
  "code",
  "pre",
]);

const STRIP_CONTENT_TAGS = new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "svg",
  "math",
  "template",
  "noscript",
  "base",
  "frameset",
  "frame",
  "link",
  "meta",
]);

const SAFE_URL = /^(https?:|mailto:)/i;

/**
 * Deterministic, dependency-free HTML sanitizer for rendering AI-generated
 * content via dangerouslySetInnerHTML.
 *
 * - Removes dangerous elements and their contents (script, style, iframe, ...).
 * - Strips all attributes except a safe `href` on `<a>` (http/https/mailto only).
 * - Drops every tag not in the formatting allowlist.
 * - Escapes stray `<` characters that could form markup.
 */
export function sanitizeHtml(html: string): string {
  let result = "";
  let index = 0;

  while (index < html.length) {
    const open = html.indexOf("<", index);

    if (open === -1) {
      result += html.slice(index);
      break;
    }

    result += html.slice(index, open);

    // Scan to the end of the tag, honoring quoted attribute values.
    let end = open + 1;
    let quote: string | null = null;
    while (end < html.length) {
      const char = html[end];
      if (quote) {
        if (char === quote) quote = null;
      } else if (char === '"' || char === "'") {
        quote = char;
      } else if (char === ">") {
        break;
      } else if (char === "<") {
        end = html.length;
        break;
      }
      end++;
    }

    // Malformed / unclosed tag — escape the "<" and move on.
    if (end >= html.length) {
      result += "&lt;";
      index = open + 1;
      continue;
    }

    const tagText = html.slice(open + 1, end).trim();
    const closing = tagText.startsWith("/");
    const tagName = (closing ? tagText.slice(1) : tagText)
      .split(/[\s/>]/)[0]
      .toLowerCase();
    index = end + 1;

    if (STRIP_CONTENT_TAGS.has(tagName)) {
      const rest = html.slice(index);
      const close = new RegExp(`</\\s*${tagName}\\s*>`, "i").exec(rest);
      if (close) index += close.index + close[0].length;
      continue;
    }

    if (!ALLOWED_TAGS.has(tagName)) continue;

    if (tagName === "br") {
      result += "<br />";
      continue;
    }
    if (tagName === "hr") {
      result += "<hr />";
      continue;
    }
    if (closing) {
      result += `</${tagName}>`;
      continue;
    }
    if (tagName === "a") {
      const href = /href\s*=\s*(["'])(.*?)\1/i.exec(tagText)?.[2] ?? "";
      if (SAFE_URL.test(href)) {
        result += `<a href="${href.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" rel="noopener noreferrer" target="_blank">`;
      } else {
        result += "<a>";
      }
      continue;
    }

    result += `<${tagName}>`;
  }

  return result;
}