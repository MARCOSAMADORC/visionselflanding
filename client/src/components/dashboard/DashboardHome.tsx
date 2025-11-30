import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  // todo: remove mock functionality
  const tools = [
    {
      id: "vision",
      icon: Eye,
      title: "Generador de Visión",
      description: "Crea imágenes de tu yo futuro",
      usage: isPremium ? null : { used: 1, total: 3 },
      locked: false,
    },
    {
      id: "wheel",
      icon: PieChart,
      title: "Rueda de la Vida 2.0",
      description: "Diagnóstica tus áreas vitales",
      usage: isPremium ? null : { used: 0, total: 1, label: "este mes" },
      locked: false,
    },
    {
      id: "retroplan",
      icon: GitBranch,
      title: "El Arquitecto",
      description: "Planifica desde el futuro",
      usage: isPremium ? null : { used: 1, total: 1 },
      locked: !isPremium,
    },
    {
      id: "coach",
      icon: MessageCircle,
      title: "Sócrates AI",
      description: "Coaching profundo con IA",
      usage: isPremium ? null : { used: 1, total: 1 },
      locked: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">
          Bienvenido a tu Panel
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
                      {tool.usage.label && ` ${tool.usage.label}`}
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
          <div className="space-y-4">
            {/* todo: remove mock functionality */}
            {[
              {
                icon: Eye,
                title: "Imagen de visión generada",
                description: "Meta: Maratón 2026",
                time: "Hace 2 horas",
              },
              {
                icon: PieChart,
                title: "Rueda de la Vida completada",
                description: "Puntuación global: 6.2/10",
                time: "Hace 1 día",
              },
              {
                icon: MessageCircle,
                title: "Sesión con Sócrates AI",
                description: "Tema: Claridad en objetivos",
                time: "Hace 3 días",
              },
            ].map((activity, i) => (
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
        </CardContent>
      </Card>
    </div>
  );
}
