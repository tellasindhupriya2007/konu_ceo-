import Sidebar from "@/components/layout/Sidebar";
import MockDataBanner from "@/components/shared/MockDataBanner";
import GlobalFilterBar from "@/components/filters/GlobalFilterBar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-surface-subtle">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <MockDataBanner />
        {/* Top bar with page title area and filter bar */}
        <div className="bg-surface border-b border-surface-border flex-shrink-0">
          <GlobalFilterBar />
        </div>
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
