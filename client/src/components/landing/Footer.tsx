import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";
import { SiLinkedin, SiX } from "react-icons/si";
import authorImage from "@assets/generated_images/author_marcos_amador_headshot.png";

export function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    // todo: remove mock functionality
    toast({
      title: "Suscrito",
      description: "Recibirás las últimas novedades de VisionSelf",
    });
    setEmail("");
  };

  const quickLinks = [
    { label: "El Método", href: "#metodo" },
    { label: "El Libro", href: "#libro" },
    { label: "Casos de Éxito", href: "#comunidad" },
    { label: "Eventos", href: "#eventos" },
    { label: "Blog", href: "#blog" },
  ];

  const legalLinks = [
    { label: "Política de Privacidad", href: "#privacy" },
    { label: "Términos de Uso", href: "#terms" },
    { label: "Cookies", href: "#cookies" },
  ];

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold">VisionSelf</span>
            </a>
            <p className="text-sm text-muted-foreground">
              Diseña tu futuro con la fusión de Neurociencia, Inteligencia Artificial
              y Gestión de Proyectos.
            </p>
            <div className="flex items-center gap-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={authorImage} alt="Marcos Amador" />
                <AvatarFallback>MA</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">Marcos Amador</p>
                <p className="text-xs text-muted-foreground">
                  Experto en producto digital
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Newsletter</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Recibe artículos sobre neurociencia, dopamina y prompts avanzados.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button type="submit" data-testid="button-subscribe">
                Suscribir
              </Button>
            </form>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Síguenos</h3>
            <div className="flex gap-3">
              <Button variant="outline" size="icon" asChild>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-linkedin"
                >
                  <SiLinkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-x"
                >
                  <SiX className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} VisionSelf. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
