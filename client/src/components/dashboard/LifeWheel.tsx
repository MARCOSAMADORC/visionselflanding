import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { AlertTriangle, Sparkles, Save } from "lucide-react";

const LIFE_AREAS = [
  { id: "salud", label: "Salud", angle: -90 },
  { id: "finanzas", label: "Finanzas", angle: -45 },
  { id: "carrera", label: "Carrera", angle: 0 },
  { id: "relaciones", label: "Relaciones", angle: 45 },
  { id: "familia", label: "Familia", angle: 90 },
  { id: "diversion", label: "Diversión", angle: 135 },
  { id: "crecimiento", label: "Crecimiento", angle: 180 },
  { id: "entorno", label: "Entorno", angle: 225 },
];

export function LifeWheel() {
  const [values, setValues] = useState<Record<string, number>>({
    salud: 5,
    finanzas: 5,
    carrera: 5,
    relaciones: 5,
    familia: 5,
    diversion: 5,
    crecimiento: 5,
    entorno: 5,
  });
  const [analysis, setAnalysis] = useState<{
    weakest: string;
    recommendation: string;
  } | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: latestWheel } = useQuery<{ lifeWheel: any }>({
    queryKey: ["/api/life-wheel/latest"],
  });

  useEffect(() => {
    if (latestWheel?.lifeWheel?.scores) {
      setValues(latestWheel.lifeWheel.scores);
      if (latestWheel.lifeWheel.analysis && latestWheel.lifeWheel.weakestArea) {
        setAnalysis({
          weakest: latestWheel.lifeWheel.weakestArea,
          recommendation: latestWheel.lifeWheel.analysis,
        });
      }
    }
  }, [latestWheel]);

  const saveMutation = useMutation({
    mutationFn: async (scores: Record<string, number>) => {
      const res = await apiRequest("POST", "/api/life-wheel", { scores });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/life-wheel/latest"] });
      setAnalysis({
        weakest: data.lifeWheel.weakestArea,
        recommendation: data.lifeWheel.analysis,
      });
      toast({
        title: "Rueda guardada",
        description: "Tu diagnóstico ha sido guardado",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "No se pudo guardar la rueda",
        variant: "destructive",
      });
    },
  });

  const handleSliderChange = (areaId: string, value: number[]) => {
    setValues((prev) => ({ ...prev, [areaId]: value[0] }));
    setAnalysis(null);
  };

  const handleAnalyze = () => {
    saveMutation.mutate(values);
  };

  const average = Object.values(values).reduce((a, b) => a + b, 0) / 8;

  const getPolygonPoints = () => {
    return LIFE_AREAS.map((area) => {
      const angleRad = (area.angle * Math.PI) / 180;
      const value = values[area.id] * 9;
      const x = 100 + value * Math.cos(angleRad);
      const y = 100 + value * Math.sin(angleRad);
      return `${x},${y}`;
    }).join(" ");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold md:text-3xl">
          Rueda de la Vida 2.0
        </h1>
        <p className="mt-1 text-muted-foreground">
          No es un dibujo, es un diagnóstico. Encuentra dónde pierdes energía.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Tu Rueda</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center p-4">
            <div className="relative h-64 w-64 md:h-80 md:w-80">
              <svg viewBox="0 0 200 200" className="h-full w-full">
                {[20, 40, 60, 80].map((r) => (
                  <circle
                    key={r}
                    cx="100"
                    cy="100"
                    r={r}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.1}
                  />
                ))}
                
                {LIFE_AREAS.map((area) => {
                  const angleRad = (area.angle * Math.PI) / 180;
                  const x2 = 100 + 90 * Math.cos(angleRad);
                  const y2 = 100 + 90 * Math.sin(angleRad);
                  const labelX = 100 + 95 * Math.cos(angleRad);
                  const labelY = 100 + 95 * Math.sin(angleRad);
                  return (
                    <g key={area.id}>
                      <line
                        x1="100"
                        y1="100"
                        x2={x2}
                        y2={y2}
                        stroke="currentColor"
                        strokeOpacity={0.1}
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-muted-foreground text-[6px]"
                      >
                        {area.label}
                      </text>
                    </g>
                  );
                })}

                <polygon
                  points={getPolygonPoints()}
                  fill="hsl(var(--primary) / 0.2)"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                />

                {LIFE_AREAS.map((area) => {
                  const angleRad = (area.angle * Math.PI) / 180;
                  const value = values[area.id] * 9;
                  const x = 100 + value * Math.cos(angleRad);
                  const y = 100 + value * Math.sin(angleRad);
                  return (
                    <circle
                      key={area.id}
                      cx={x}
                      cy={y}
                      r="5"
                      fill="hsl(var(--primary))"
                      className="cursor-pointer transition-all hover:r-7"
                    />
                  );
                })}
              </svg>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2">
                <Badge variant="outline">
                  Promedio: {average.toFixed(1)}/10
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Ajusta tus Valores</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {LIFE_AREAS.map((area) => (
                <div key={area.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">{area.label}</label>
                    <span className="text-sm text-muted-foreground">
                      {values[area.id]}/10
                    </span>
                  </div>
                  <Slider
                    value={[values[area.id]]}
                    onValueChange={(v) => handleSliderChange(area.id, v)}
                    max={10}
                    min={1}
                    step={1}
                    data-testid={`slider-${area.id}`}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              className="flex-1"
              onClick={handleAnalyze}
              disabled={saveMutation.isPending}
              data-testid="button-analyze"
            >
              {saveMutation.isPending ? (
                "Analizando..."
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Analizar y Guardar
                </>
              )}
            </Button>
          </div>

          {analysis && (
            <Card className="border-destructive/50 bg-destructive/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                  <div>
                    <p className="font-medium">
                      Eslabón débil: {analysis.weakest}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {analysis.recommendation}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
