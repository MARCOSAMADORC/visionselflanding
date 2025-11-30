import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu, X, Sparkles } from "lucide-react";

interface HeaderProps {
  onLogin?: () => void;
  onBookAccess?: () => void;
}

export function Header({ onLogin, onBookAccess }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "El Método", href: "#metodo" },
    { label: "El Libro", href: "#libro" },
    { label: "Casos de Éxito", href: "#comunidad" },
    { label: "Eventos", href: "#eventos" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2" data-testid="link-logo">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="font-display text-xl font-bold tracking-tight">VisionSelf</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              data-testid={`link-nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button
            variant="ghost"
            onClick={onBookAccess}
            data-testid="button-book-access"
          >
            Tengo el Libro
          </Button>
          <Button onClick={onLogin} data-testid="button-login">
            Empezar Gratis
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="outline" onClick={onBookAccess} className="w-full">
                Tengo el Libro
              </Button>
              <Button onClick={onLogin} className="w-full">
                Empezar Gratis
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
