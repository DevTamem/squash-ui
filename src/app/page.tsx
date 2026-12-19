import { SquashButton } from "@/registry/components/squash-button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-zinc-950 px-6 py-24 text-zinc-100">
      <div className="flex flex-col items-center gap-10 text-center">
        <header className="flex flex-col items-center gap-2">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
            squash-ui
          </h1>
          <p className="text-sm text-zinc-400">
            Volume-preserving squash-and-stretch primitives for React.
          </p>
        </header>

        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <SquashButton feel="snappy">Snappy</SquashButton>
            <SquashButton feel="playful">Playful</SquashButton>
            <SquashButton feel="bouncy">Bouncy</SquashButton>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <SquashButton variant="secondary" feel="playful">
              Secondary
            </SquashButton>
            <SquashButton variant="ghost" feel="bouncy">
              Ghost
            </SquashButton>
          </div>
        </div>
      </div>
    </main>
  );
}
