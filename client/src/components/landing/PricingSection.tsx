import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Crown } from "lucide-react";

interface PricingSectionProps {
  onSelectPlan?: (plan: "free" | "pro") => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const plans = [
    {
      id: "free" as const,
      name: "Gratuito",
      description: "Para empezar a diseñar tu visión",
      price: "€0",
      period: "para siempre",
      icon: Sparkles,
      features: [
        "3 créditos para generar imágenes",
        "1 diagnóstico de Rueda de la Vida al mes",
        "1 sesión de Sócrates AI",
        "1 plan Retro-Plan básico",
        "Acceso al Workshop (con libro)",
      ],
      cta: "Empezar Gratis",
      popular: false,
    },
    {
      id: "pro" as const,
      name: "VisionSelf PRO",
      description: "Para transformar tu vida en serio",
      price: "€19",
      period: "/mes",
      icon: Crown,
      features: [
        "Generador de imágenes ilimitado",
        "Modelos avanzados (8K fotorrealismo)",
        "Duelo de Avatares (Split Screen)",
        "Coach AI sin límites + historial",
        "Modos: Empático, Socrático, Estratega",
        "Neuro-Audios personalizados",
        "Email diario con tu visión",
        "Galería infinita + alta resolución",
        "Acceso a Squads VIP",
        "Retos mensuales con premios",
      ],
      cta: "Comenzar PRO",
      popular: true,
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-4">
            Planes
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Elige tu Nivel de Transformación
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Comienza gratis y desbloquea todo el potencial cuando estés listo.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative flex flex-col ${
                plan.popular ? "border-primary" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary px-4">Más Popular</Badge>
                </div>
              )}
              <CardHeader className="text-center">
                <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <plan.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-6">
                <ul className="flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => onSelectPlan?.(plan.id)}
                  data-testid={`button-plan-${plan.id}`}
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Cancela en cualquier momento. Sin compromisos.
        </p>
      </div>
    </section>
  );
}
