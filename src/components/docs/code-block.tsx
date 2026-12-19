import { highlightCode } from "@/lib/highlight";
import { cn } from "@/lib/utils";
import { CopyButton } from "@/components/docs/copy-button";

export interface CodeBlockProps {
  code: string;
  lang?: string;
  filename?: string;
  agentPrompt?: string;
  className?: string;
}

export async function CodeBlock({
  code,
  lang = "tsx",
  filename,
  agentPrompt,
  className,
}: CodeBlockProps) {
  const html = await highlightCode(code, lang);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/50 px-3.5 py-2">
        <span className="truncate font-mono text-xs text-zinc-400">
          {filename ?? lang}
        </span>
        <div className="flex items-center gap-2">
          {agentPrompt ? (
            <CopyButton
              value={agentPrompt}
              label="Copy Agent Prompt"
              copiedLabel="Prompt Copied"
              ariaLabel="Copy Agent Prompt to clipboard"
            />
          ) : null}
          <CopyButton
            value={code}
            label="Copy Code"
            copiedLabel="Copied"
            ariaLabel="Copy code to clipboard"
          />
        </div>
      </div>

      <div
        className="shiki-container max-h-[480px] overflow-auto"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
