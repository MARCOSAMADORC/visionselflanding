import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "../dashboard/DashboardSidebar";

export default function DashboardSidebarExample() {
  return (
    <SidebarProvider>
      <DashboardSidebar
        currentPage="dashboard"
        onNavigate={(page) => console.log("Navigate to:", page)}
        isPremium={false}
        credits={2}
        maxCredits={3}
      />
    </SidebarProvider>
  );
}
