import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Calendar,
  Target,
  Sparkles,
  ChevronRight,
  Flag,
  CheckCircle2,
} from "lucide-react";

interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  completed: boolean;
}

export function RetroPlan() {
  const [goalDate, setGoalDate] = useState("2026-12-31");
  const [goalTitle, setGoalTitle] = useState("");
  const [goalDescription, setGoalDescription] = useState("");
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!goalTitle.trim() || !goalDate) {
      toast({
        title: "Completa los campos",
        description: "Define tu meta y fecha objetivo",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);

    // todo: remove mock functionality
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const mockMilestones: Milestone[] = [
      {
        id: "1",
        date: goalDate,
        title: "META LOGRADA",
        description: goalTitle,
        completed: false,
      },
      {
        id: "2",
        date: "2026-09-01",
        title: "Fase Final",
        description: "Últimos ajustes y preparación para el objetivo final",
        completed: false,
      },
      {
        id: "3",
        date: "2026-06-01",
        title: "Punto Medio",
        description: "Evaluación de progreso y ajuste de estrategia",
        completed: false,
      },
      {
        id: "4",
        date: "2026-03-01",
        title: "Primeros Resultados",
        description: "Validación de la dirección y primeros logros tangibles",
        completed: false,
      },
      {
        id: "5",
        date: "2026-01-15",
        title: "Inicio del Camino",
        description: "Establecer rutinas y sistemas fundamentales",
        completed: true,
      },
    ];

    setMilestones(mockMilestones);
    toast({
      title: "Plan generado",
      description: "Tu Retro-Plan está listo para ejecutar",
    });
    setIsGenerating(false);
  };

  const toggleMilestone = (id: string) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">
          El Arquitecto de Proyectos
        </h1>
        <p className="mt-1 text-muted-foreground">
          Ingeniería inversa desde tu futuro hasta hoy.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Target className="h-5 w-5 text-primary" />
              Define tu Meta
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="goal-date">Fecha Objetivo</Label>
              <Input
                id="goal-date"
                type="date"
                value={goalDate}
                onChange={(e) => setGoalDate(e.target.value)}
                data-testid="input-goal-date"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal-title">Tu Meta</Label>
              <Input
                id="goal-title"
                placeholder="Ej: Correr mi primer maratón"
                value={goalTitle}
                onChange={(e) => setGoalTitle(e.target.value)}
                data-testid="input-goal-title"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal-description">Detalles (opcional)</Label>
              <Textarea
                id="goal-description"
                placeholder="Describe cómo se ve el éxito..."
                value={goalDescription}
                onChange={(e) => setGoalDescription(e.target.value)}
                rows={3}
                data-testid="textarea-goal-description"
              />
            </div>
            <Button
              className="w-full"
              onClick={handleGenerate}
              disabled={isGenerating}
              data-testid="button-generate-plan"
            >
              {isGenerating ? (
                "Generando..."
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generar Retro-Plan
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Calendar className="h-5 w-5 text-primary" />
              Tu Línea de Tiempo
            </CardTitle>
          </CardHeader>
          <CardContent>
            {milestones.length > 0 ? (
              <div className="relative">
                <div className="absolute left-4 top-0 h-full w-0.5 bg-border" />
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div
                      key={milestone.id}
                      className="relative flex gap-4 pl-10"
                    >
                      <div
                        className={`absolute left-2 top-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border-2 transition-colors ${
                          milestone.completed
                            ? "border-primary bg-primary"
                            : "border-muted-foreground bg-background"
                        }`}
                        onClick={() => toggleMilestone(milestone.id)}
                        data-testid={`milestone-${milestone.id}`}
                      >
                        {milestone.completed && (
                          <CheckCircle2 className="h-3 w-3 text-primary-foreground" />
                        )}
                      </div>
                      <div
                        className={`flex-1 rounded-lg border p-4 transition-colors ${
                          milestone.completed ? "bg-primary/5" : ""
                        }`}
                      >
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          {index === 0 && (
                            <Badge className="gap-1">
                              <Flag className="h-3 w-3" />
                              Meta Final
                            </Badge>
                          )}
                          <Badge variant="outline" className="text-xs">
                            {new Date(milestone.date).toLocaleDateString("es-ES", {
                              month: "short",
                              year: "numeric",
                            })}
                          </Badge>
                        </div>
                        <h4
                          className={`font-medium ${
                            milestone.completed ? "line-through opacity-60" : ""
                          }`}
                        >
                          {milestone.title}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {milestone.description}
                        </p>
                      </div>
                      {index < milestones.length - 1 && (
                        <ChevronRight className="absolute -left-6 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted-foreground" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Calendar className="mb-3 h-12 w-12 text-muted-foreground/50" />
                <p className="text-muted-foreground">
                  Define tu meta y genera tu Retro-Plan
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
