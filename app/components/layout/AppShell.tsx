import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row lg:px-4 lg:py-4">
        <div className="hidden w-72 shrink-0 px-3 py-3 lg:block">
          <Sidebar />
        </div>

        <div className="flex-1 lg:rounded-[32px] lg:border lg:border-slate-200 lg:bg-white lg:shadow-xl">
          <Header />
          <main className="p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
