import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Lightbulb,
  Brain,
  Eye,
  Rocket,
  UserCircle,
  ExternalLink,
  Gift,
} from "lucide-react";
import bookImage from "@assets/generated_images/visionself_book_cover_product.png";

interface BookSectionProps {
  onRedeem?: (orderId: string) => void;
}

export function BookSection({ onRedeem }: BookSectionProps) {
  const [orderId, setOrderId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const bookParts = [
    { icon: Lightbulb, title: "Despertar", color: "text-yellow-500" },
    { icon: Brain, title: "Mente", color: "text-purple-500" },
    { icon: Eye, title: "Visión", color: "text-blue-500" },
    { icon: Rocket, title: "Ejecución", color: "text-green-500" },
    { icon: UserCircle, title: "Identidad", color: "text-orange-500" },
  ];

  const handleRedeem = async () => {
    if (!orderId.trim()) {
      toast({
        title: "Error",
        description: "Por favor ingresa tu ID de pedido de Amazon",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    // todo: remove mock functionality
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: "Bonus Desbloqueado",
      description: "Ya tienes acceso al Workshop y al PDF del Manifiesto",
    });
    
    onRedeem?.(orderId);
    setOrderId("");
    setIsSubmitting(false);
  };

  return (
    <section id="libro" className="bg-muted/30 py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-4">
            El Manual de Instrucciones
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            VisionSelf: Verte Antes De Ser
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Para el que está cansado de la "autoayuda mágica" y quiere arquitectura diaria.
          </p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img
                src={bookImage}
                alt="VisionSelf Book"
                className="w-64 rounded-lg shadow-2xl md:w-80"
                data-testid="img-book-section"
              />
              <div className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-lg bg-primary/20" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-4">
              {bookParts.map((part) => (
                <Card key={part.title} className="text-center">
                  <CardContent className="flex flex-col items-center gap-2 p-3 md:p-4">
                    <part.icon className={`h-6 w-6 ${part.color}`} />
                    <span className="text-xs font-medium md:text-sm">{part.title}</span>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Gift className="h-5 w-5 text-primary" />
                  Canjea tu Bonus de Lanzamiento
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  ¿Ya compraste el libro en Amazon? Introduce tu ID de pedido para
                  desbloquear el Workshop "Diseña tu 2026" + PDF del Manifiesto.
                </p>
                <div className="space-y-2">
                  <Label htmlFor="order-id">ID de Pedido de Amazon</Label>
                  <div className="flex gap-2">
                    <Input
                      id="order-id"
                      placeholder="ej. 123-4567890-1234567"
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      data-testid="input-order-id"
                    />
                    <Button
                      onClick={handleRedeem}
                      disabled={isSubmitting}
                      data-testid="button-redeem"
                    >
                      {isSubmitting ? "Verificando..." : "Canjear"}
                    </Button>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  asChild
                >
                  <a
                    href="https://amazon.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="link-amazon"
                  >
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Comprar en Amazon
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
