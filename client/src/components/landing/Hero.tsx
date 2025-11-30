import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Brain, Cpu, Target } from "lucide-react";
import bookImage from "@assets/generated_images/visionself_book_cover_product.png";
import appImage from "@assets/generated_images/app_interface_smartphone_mockup.png";

interface HeroProps {
  onGetStarted?: () => void;
  onLearnMore?: () => void;
}

export function Hero({ onGetStarted, onLearnMore }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="gap-1">
                <Brain className="h-3 w-3" />
                Neurociencia
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Cpu className="h-3 w-3" />
                IA
              </Badge>
              <Badge variant="secondary" className="gap-1">
                <Target className="h-3 w-3" />
                Gestión
              </Badge>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Diseña tu Futuro.{" "}
              <span className="text-primary">Entrena tu Cerebro.</span>{" "}
              Ejecuta tu Vida.
            </h1>

            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">
              La primera plataforma que une Neurociencia, Inteligencia Artificial
              y Gestión de Proyectos para que dejes de soñar y empieces a construir.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button size="lg" onClick={onGetStarted} data-testid="button-get-started">
                Empezar Gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onLearnMore}
                data-testid="button-learn-more"
              >
                Ver el Método
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              +2,500 personas ya están diseñando su visión
            </p>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="relative">
              <img
                src={bookImage}
                alt="VisionSelf Book"
                className="relative z-10 w-48 rounded-lg shadow-2xl md:w-56 lg:w-64"
                data-testid="img-book"
              />
              <img
                src={appImage}
                alt="VisionSelf App"
                className="absolute -right-8 top-8 z-20 w-40 rounded-xl shadow-2xl md:-right-12 md:w-48 lg:-right-16 lg:w-56"
                data-testid="img-app"
              />
              <div className="absolute -bottom-4 -left-4 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full bg-secondary/20 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
