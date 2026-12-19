import { Header } from "@/components/docs/header";
import { Sidebar } from "@/components/docs/sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-950 text-zinc-100">
      <Header />
      <div className="mx-auto flex w-full max-w-6xl flex-1 px-4 sm:px-6">
        <Sidebar />
        <main className="min-w-0 flex-1 py-10 md:border-l md:border-zinc-800 md:pl-10">
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
