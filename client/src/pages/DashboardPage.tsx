import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHome } from "@/components/dashboard/DashboardHome";
import { VisionGenerator } from "@/components/dashboard/VisionGenerator";
import { LifeWheel } from "@/components/dashboard/LifeWheel";
import { SocratesChat } from "@/components/dashboard/SocratesChat";
import { RetroPlan } from "@/components/dashboard/RetroPlan";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, User } from "lucide-react";

interface DashboardPageProps {
  onLogout?: () => void;
}

export function DashboardPage({ onLogout }: DashboardPageProps) {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    onLogout?.();
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  const renderContent = () => {
    switch (currentPage) {
      case "vision":
        return <VisionGenerator isPremium={user?.isPremium} creditsRemaining={user?.credits || 0} />;
      case "wheel":
        return <LifeWheel />;
      case "coach":
        return <SocratesChat />;
      case "retroplan":
        return <RetroPlan />;
      case "gallery":
        return (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Galería próximamente...
          </div>
        );
      case "settings":
        return (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Configuración próximamente...
          </div>
        );
      default:
        return (
          <DashboardHome isPremium={user?.isPremium} onNavigate={setCurrentPage} />
        );
    }
  };

  const userInitials = user?.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isPremium={user?.isPremium}
          credits={user?.credits || 0}
          maxCredits={3}
        />
        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="flex h-14 items-center justify-between gap-4 border-b border-border bg-background px-4">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-8 w-8 cursor-pointer">
                    <AvatarFallback>{userInitials}</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => setCurrentPage("settings")}
                    data-testid="menu-settings"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Ajustes
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar Sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6">{renderContent()}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
