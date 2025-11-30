import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  LayoutDashboard,
  Eye,
  PieChart,
  GitBranch,
  MessageCircle,
  Images,
  Settings,
  Crown,
  Zap,
} from "lucide-react";

interface DashboardSidebarProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
  isPremium?: boolean;
  credits?: number;
  maxCredits?: number;
}

export function DashboardSidebar({
  currentPage = "dashboard",
  onNavigate,
  isPremium = false,
  credits = 2,
  maxCredits = 3,
}: DashboardSidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Panel de Control", icon: LayoutDashboard },
    { id: "vision", label: "Generador de Visión", icon: Eye },
    { id: "wheel", label: "Rueda de la Vida", icon: PieChart },
    { id: "retroplan", label: "El Arquitecto", icon: GitBranch },
    { id: "coach", label: "Sócrates AI", icon: MessageCircle },
    { id: "gallery", label: "Mi Galería", icon: Images },
    { id: "settings", label: "Ajustes", icon: Settings },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <a href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-display text-lg font-bold">VisionSelf</span>
        </a>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Herramientas</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onNavigate?.(item.id)}
                    isActive={currentPage === item.id}
                    data-testid={`nav-${item.id}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!isPremium ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1">
                <Zap className="h-4 w-4 text-primary" />
                Créditos
              </span>
              <Badge variant="secondary">
                {credits}/{maxCredits}
              </Badge>
            </div>
            <Progress value={(credits / maxCredits) * 100} className="h-2" />
            <Button
              className="w-full gap-2"
              onClick={() => onNavigate?.("upgrade")}
              data-testid="button-upgrade"
            >
              <Crown className="h-4 w-4" />
              Upgrade a PRO
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg bg-primary/10 p-3">
            <Crown className="h-5 w-5 text-primary" />
            <div>
              <p className="text-sm font-medium">VisionSelf PRO</p>
              <p className="text-xs text-muted-foreground">Acceso ilimitado</p>
            </div>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
