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
  // todo: remove mock functionality
  const [isPremium] = useState(false);
  const [credits] = useState(2);

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "4rem",
  };

  const renderContent = () => {
    switch (currentPage) {
      case "vision":
        return <VisionGenerator isPremium={isPremium} creditsRemaining={credits} />;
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
          <DashboardHome isPremium={isPremium} onNavigate={setCurrentPage} />
        );
    }
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <DashboardSidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isPremium={isPremium}
          credits={credits}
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
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem data-testid="menu-profile">
                    <User className="mr-2 h-4 w-4" />
                    Mi Perfil
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setCurrentPage("settings")}
                    data-testid="menu-settings"
                  >
                    <Settings className="mr-2 h-4 w-4" />
                    Ajustes
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout} data-testid="menu-logout">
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
