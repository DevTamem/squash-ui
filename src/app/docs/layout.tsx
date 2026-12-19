import { Header } from "@/components/docs/header";
import { Sidebar } from "@/components/docs/sidebar";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-zinc-950 text-zinc-100">
      <Header fullWidth />
      <div className="flex w-full flex-1">
        <Sidebar />
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-4xl px-6 py-10 md:px-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
