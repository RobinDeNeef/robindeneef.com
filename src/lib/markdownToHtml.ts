import { remark } from "remark";
import gfm from "remark-gfm";
import html from "remark-html";

function wrapTables(html: string): string {
  return html
    .replace(/<table\b/gi, '<div class="post-body-table-wrap"><table')
    .replace(/<\/table>/gi, "</table></div>");
}

export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(gfm).use(html).process(markdown);
  return wrapTables(result.toString());
}
