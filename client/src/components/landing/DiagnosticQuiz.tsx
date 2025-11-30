import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Ghost, Sparkles, Check } from "lucide-react";

interface DiagnosticQuizProps {
  onSelect?: (choice: "ghost" | "future") => void;
}

export function DiagnosticQuiz({ onSelect }: DiagnosticQuizProps) {
  const [selected, setSelected] = useState<"ghost" | "future" | null>(null);

  const handleSelect = (choice: "ghost" | "future") => {
    setSelected(choice);
    onSelect?.(choice);
  };

  return (
    <section id="metodo" className="bg-muted/30 py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            ¿Vives en la Niebla o en el Diseño?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            ¿Quién está al mando hoy?
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <Card
            className={`cursor-pointer transition-all hover-elevate ${
              selected === "ghost"
                ? "ring-2 ring-destructive"
                : ""
            }`}
            onClick={() => handleSelect("ghost")}
            data-testid="card-ghost"
          >
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center md:p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <Ghost className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="font-display text-xl font-semibold">Tu Yo Fantasma</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  Inercia diaria
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  Excusas constantes
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  "Algún día lo haré"
                </li>
              </ul>
              {selected === "ghost" && (
                <div className="mt-2 flex items-center gap-1 text-destructive">
                  <Check className="h-4 w-4" />
                  <span className="text-sm font-medium">Seleccionado</span>
                </div>
              )}
            </CardContent>
          </Card>

          <Card
            className={`cursor-pointer transition-all hover-elevate ${
              selected === "future"
                ? "ring-2 ring-primary"
                : ""
            }`}
            onClick={() => handleSelect("future")}
            data-testid="card-future"
          >
            <CardContent className="flex flex-col items-center gap-4 p-6 text-center md:p-8">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold">Tu Yo Futuro</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Visión clara
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Dopamina productiva
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Acción constante
                </li>
              </ul>
              {selected === "future" && (
                <div className="mt-2 flex items-center gap-1 text-primary">
                  <Check className="h-4 w-4" />
                  <span className="text-sm font-medium">Seleccionado</span>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <p className="mt-8 text-center italic text-muted-foreground md:mt-12">
          "Si no diseñas tu visión, tu inercia diseñará tu destino por ti."
        </p>
      </div>
    </section>
  );
}
