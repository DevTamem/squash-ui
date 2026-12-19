import { codeToHtml } from "shiki";

export async function highlightCode(
  code: string,
  lang = "tsx"
): Promise<string> {
  "use cache";

  return codeToHtml(code, {
    lang,
    theme: "github-dark-default",
  });
}
