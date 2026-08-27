import type { ReactNode } from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { TopNav } from "./top-nav";
import { MeshDriftBackground } from "@/components/ui/mesh-drift-background";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-svh bg-[#101010]">
      <MeshDriftBackground />
      <SidebarProvider className="relative z-10 bg-transparent [&_[data-sidebar=sidebar]]:bg-sidebar/40 [&_[data-sidebar=sidebar]]:backdrop-blur-xl">
        <AppSidebar />
        <SidebarInset className="bg-transparent">
          <TopNav />
          <main className="relative z-10 flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
