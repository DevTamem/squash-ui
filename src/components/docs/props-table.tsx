import type { ComponentPropDoc } from "@/content/components";

export interface PropsTableProps {
  props: ComponentPropDoc[];
}

export function PropsTable({ props }: PropsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-800">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-900/50 text-xs font-medium uppercase tracking-wider text-zinc-400">
            <th className="px-4 py-3">Prop</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Default</th>
            <th className="px-4 py-3">Description</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/80">
          {props.map((prop) => (
            <tr key={prop.name} className="align-top">
              <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-medium text-zinc-100">
                {prop.name}
              </td>
              <td className="px-4 py-3 font-mono text-xs text-zinc-300">
                <code className="rounded bg-zinc-900 px-1.5 py-0.5 border border-zinc-800">
                  {prop.type}
                </code>
              </td>
              <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-zinc-400">
                {prop.defaultValue}
              </td>
              <td className="min-w-[220px] px-4 py-3 text-sm leading-relaxed text-zinc-400">
                {prop.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
