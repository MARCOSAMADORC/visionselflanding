import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Eye, PieChart, GitBranch, MessageCircle, ArrowRight } from "lucide-react";
import marathonImage from "@assets/generated_images/marathon_achievement_vision_image.png";

interface FeatureShowcaseProps {
  onTryFeature?: (feature: string) => void;
}

export function FeatureShowcase({ onTryFeature }: FeatureShowcaseProps) {
  const [sliderValue, setSliderValue] = useState([50]);

  const features = [
    {
      id: "vision",
      icon: Eye,
      badge: "IA Image Generator",
      title: "El Motor de Visión",
      description: "Sube una selfie. Escribe tu meta. Mírate lográndolo.",
      hasSlider: true,
    },
    {
      id: "wheel",
      icon: PieChart,
      badge: "2.0",
      title: "La Rueda de la Vida",
      description: "No es un dibujo, es un diagnóstico. Encuentra dónde pierdes energía.",
      hasWheel: true,
    },
    {
      id: "retroplan",
      icon: GitBranch,
      badge: "Retro-Plan",
      title: "El Arquitecto de Proyectos",
      description: "Ingeniería inversa desde tu futuro hasta hoy.",
      hasTimeline: true,
    },
    {
      id: "socrates",
      icon: MessageCircle,
      badge: "5 Whys",
      title: "Sócrates AI",
      description: "Tu coach estoico personal. Te hará las preguntas que no te atreves a hacerte.",
      hasChat: true,
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-4">
            Suite de Herramientas
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            La Tecnología que Trabaja para Ti
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Herramientas potenciadas por IA para diseñar, visualizar y ejecutar tu visión.
          </p>
        </div>

        <div className="space-y-12 md:space-y-16">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
                index % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={`flex flex-col gap-4 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <Badge variant="secondary" className="w-fit gap-1">
                  <feature.icon className="h-3 w-3" />
                  {feature.badge}
                </Badge>
                <h3 className="font-display text-2xl font-bold md:text-3xl">
                  {feature.title}
                </h3>
                <p className="text-lg text-muted-foreground">{feature.description}</p>
                <Button
                  variant="outline"
                  className="mt-2 w-fit"
                  onClick={() => onTryFeature?.(feature.id)}
                  data-testid={`button-try-${feature.id}`}
                >
                  Probar ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <Card className={`overflow-hidden ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <CardContent className="p-0">
                  {feature.hasSlider && (
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <div className="absolute inset-0 bg-muted" />
                      <img
                        src={marathonImage}
                        alt="Before/After Vision"
                        className="absolute inset-0 h-full w-full object-cover"
                        style={{ clipPath: `inset(0 ${100 - sliderValue[0]}% 0 0)` }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-4/5">
                          <Slider
                            value={sliderValue}
                            onValueChange={setSliderValue}
                            max={100}
                            step={1}
                            className="cursor-ew-resize"
                            data-testid="slider-before-after"
                          />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 rounded-md bg-background/80 px-2 py-1 text-xs font-medium backdrop-blur">
                        Antes
                      </div>
                      <div className="absolute bottom-4 right-4 rounded-md bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                        Después
                      </div>
                    </div>
                  )}

                  {feature.hasWheel && (
                    <div className="flex aspect-[4/3] items-center justify-center bg-muted/50 p-8">
                      <div className="relative h-48 w-48 md:h-56 md:w-56">
                        <svg viewBox="0 0 200 200" className="h-full w-full">
                          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                            const angle = (i * 45 - 90) * (Math.PI / 180);
                            const values = [70, 45, 80, 60, 55, 85, 40, 75];
                            const r = values[i];
                            const x = 100 + r * Math.cos(angle);
                            const y = 100 + r * Math.sin(angle);
                            return (
                              <g key={i}>
                                <line
                                  x1="100"
                                  y1="100"
                                  x2={100 + 90 * Math.cos(angle)}
                                  y2={100 + 90 * Math.sin(angle)}
                                  stroke="currentColor"
                                  strokeOpacity={0.1}
                                />
                                <circle
                                  cx={x}
                                  cy={y}
                                  r="6"
                                  fill="hsl(var(--primary))"
                                  className="transition-all"
                                />
                              </g>
                            );
                          })}
                          <polygon
                            points={[0, 1, 2, 3, 4, 5, 6, 7]
                              .map((i) => {
                                const angle = (i * 45 - 90) * (Math.PI / 180);
                                const values = [70, 45, 80, 60, 55, 85, 40, 75];
                                const r = values[i];
                                return `${100 + r * Math.cos(angle)},${100 + r * Math.sin(angle)}`;
                              })
                              .join(" ")}
                            fill="hsl(var(--primary) / 0.2)"
                            stroke="hsl(var(--primary))"
                            strokeWidth="2"
                          />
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
                        </svg>
                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-destructive px-3 py-1 text-xs font-medium text-destructive-foreground">
                          Eslabón débil: Finanzas
                        </div>
                      </div>
                    </div>
                  )}

                  {feature.hasTimeline && (
                    <div className="flex aspect-[4/3] items-center justify-center overflow-x-auto bg-muted/50 p-8">
                      <div className="flex items-center gap-4">
                        {["Dic 2026", "Sep 2026", "Jun 2026", "Mar 2026", "Hoy"].map(
                          (date, i) => (
                            <div key={date} className="flex items-center gap-4">
                              <div className="flex flex-col items-center gap-2">
                                <div
                                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                                    i === 4
                                      ? "bg-primary text-primary-foreground"
                                      : "bg-card border"
                                  }`}
                                >
                                  <span className="text-xs font-medium">{i + 1}</span>
                                </div>
                                <span className="whitespace-nowrap text-xs text-muted-foreground">
                                  {date}
                                </span>
                              </div>
                              {i < 4 && (
                                <div className="h-0.5 w-8 bg-border" />
                              )}
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {feature.hasChat && (
                    <div className="flex aspect-[4/3] flex-col bg-muted/50 p-4">
                      <div className="flex-1 space-y-3 overflow-auto">
                        <div className="flex gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                            S
                          </div>
                          <div className="rounded-lg bg-card p-3 text-sm">
                            ¿Por qué quieres lograr esta meta?
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="rounded-lg bg-primary p-3 text-sm text-primary-foreground">
                            Para tener más libertad financiera...
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                            S
                          </div>
                          <div className="rounded-lg bg-card p-3 text-sm">
                            ¿Y por qué es importante la libertad financiera para ti?
                          </div>
                        </div>
                      </div>
                      <div className="mt-2 flex gap-2">
                        {["Profundizar", "Cambiar tema", "Modo Duro"].map((chip) => (
                          <Button key={chip} variant="outline" size="sm">
                            {chip}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
