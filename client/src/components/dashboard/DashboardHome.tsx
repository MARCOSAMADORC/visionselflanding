import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import {
  Eye,
  PieChart,
  GitBranch,
  MessageCircle,
  ArrowRight,
  Lock,
  Zap,
} from "lucide-react";

interface DashboardHomeProps {
  isPremium?: boolean;
  onNavigate?: (page: string) => void;
}

export function DashboardHome({ isPremium = false, onNavigate }: DashboardHomeProps) {
  const { user } = useAuth();
  
  const { data: visionsData } = useQuery<{ visions: any[] }>({
    queryKey: ["/api/visions"],
  });

  const { data: lifeWheelData } = useQuery<{ lifeWheel: any }>({
    queryKey: ["/api/life-wheel/latest"],
  });

  const { data: plansData } = useQuery<{ plans: any[] }>({
    queryKey: ["/api/retro-plans"],
  });

  const tools = [
    {
      id: "vision",
      icon: Eye,
      title: "Generador de Visión",
      description: "Crea imágenes de tu yo futuro",
      usage: isPremium ? null : { used: (3 - (user?.credits || 0)), total: 3 },
      locked: false,
    },
    {
      id: "wheel",
      icon: PieChart,
      title: "Rueda de la Vida 2.0",
      description: "Diagnóstica tus áreas vitales",
      usage: null,
      locked: false,
    },
    {
      id: "retroplan",
      icon: GitBranch,
      title: "El Arquitecto",
      description: "Planifica desde el futuro",
      usage: null,
      locked: false,
    },
    {
      id: "coach",
      icon: MessageCircle,
      title: "Sócrates AI",
      description: "Coaching profundo con IA",
      usage: null,
      locked: false,
    },
  ];

  const recentActivity = [];
  
  if (visionsData?.visions?.[0]) {
    recentActivity.push({
      icon: Eye,
      title: "Imagen de visión generada",
      description: `Meta: ${visionsData.visions[0].goalText.slice(0, 30)}...`,
      time: new Date(visionsData.visions[0].createdAt).toLocaleDateString("es-ES"),
    });
  }
  
  if (lifeWheelData?.lifeWheel) {
    const scores = lifeWheelData.lifeWheel.scores;
    const avg = Object.values(scores).reduce((a: number, b: any) => a + b, 0) / Object.keys(scores).length;
    recentActivity.push({
      icon: PieChart,
      title: "Rueda de la Vida completada",
      description: `Puntuación global: ${avg.toFixed(1)}/10`,
      time: new Date(lifeWheelData.lifeWheel.createdAt).toLocaleDateString("es-ES"),
    });
  }

  if (plansData?.plans?.[0]) {
    recentActivity.push({
      icon: GitBranch,
      title: "Retro-Plan creado",
      description: plansData.plans[0].goalTitle.slice(0, 40),
      time: new Date(plansData.plans[0].createdAt).toLocaleDateString("es-ES"),
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">
          Bienvenido{user?.name ? `, ${user.name.split(" ")[0]}` : ""}
        </h1>
        <p className="mt-1 text-muted-foreground">
          Elige una herramienta para comenzar a diseñar tu visión.
        </p>
      </div>

      {!isPremium && (
        <Card className="border-primary/50 bg-primary/5">
          <CardContent className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium">Desbloquea todo el potencial</p>
                <p className="text-sm text-muted-foreground">
                  Imágenes ilimitadas, audios personalizados y más
                </p>
              </div>
            </div>
            <Button onClick={() => onNavigate?.("upgrade")} data-testid="button-upgrade-banner">
              Ver planes PRO
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.map((tool) => (
          <Card
            key={tool.id}
            className={`relative transition-all hover-elevate ${
              tool.locked ? "opacity-75" : "cursor-pointer"
            }`}
            onClick={() => !tool.locked && onNavigate?.(tool.id)}
            data-testid={`card-tool-${tool.id}`}
          >
            {tool.locked && (
              <div className="absolute right-3 top-3">
                <Badge variant="secondary" className="gap-1">
                  <Lock className="h-3 w-3" />
                  PRO
                </Badge>
              </div>
            )}
            <CardHeader className="pb-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <tool.icon className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="mb-1 text-base">{tool.title}</CardTitle>
              <p className="text-sm text-muted-foreground">{tool.description}</p>
              {tool.usage && (
                <div className="mt-3 space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>
                      {tool.usage.used}/{tool.usage.total} usados
                    </span>
                  </div>
                  <Progress
                    value={(tool.usage.used / tool.usage.total) * 100}
                    className="h-1.5"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Actividad Reciente</CardTitle>
        </CardHeader>
        <CardContent>
          {recentActivity.length > 0 ? (
            <div className="space-y-4">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    <activity.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.description}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Aún no tienes actividad. Comienza usando una de las herramientas.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
