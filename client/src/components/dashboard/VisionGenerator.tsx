import { useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Upload,
  Sparkles,
  Download,
  RefreshCw,
  ImageIcon,
  Zap,
} from "lucide-react";

interface VisionGeneratorProps {
  isPremium?: boolean;
  creditsRemaining?: number;
}

export function VisionGenerator({
  isPremium = false,
  creditsRemaining = 0,
}: VisionGeneratorProps) {
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [selfiePreview, setSelfiePreview] = useState<string | null>(null);
  const [goalText, setGoalText] = useState("");
  const [category, setCategory] = useState("");
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const generateMutation = useMutation({
    mutationFn: async (data: { goalText: string; category?: string; selfieBase64?: string }) => {
      const res = await apiRequest("POST", "/api/vision/generate", data);
      return res.json();
    },
    onSuccess: (data) => {
      setGeneratedImage(data.vision.imageUrl);
      queryClient.invalidateQueries({ queryKey: ["/api/auth/me"] });
      queryClient.invalidateQueries({ queryKey: ["/api/visions"] });
      toast({
        title: "Imagen generada",
        description: "Tu visión está lista para descargar",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "No se pudo generar la imagen",
        variant: "destructive",
      });
    },
  });

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelfieFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setSelfiePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelfieFile(file);
      const reader = new FileReader();
      reader.onload = (ev) => setSelfiePreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const handleGenerate = async () => {
    if (!goalText.trim()) {
      toast({
        title: "Completa los campos",
        description: "Describe tu meta para generar la imagen",
        variant: "destructive",
      });
      return;
    }

    if (!isPremium && creditsRemaining <= 0) {
      toast({
        title: "Sin créditos",
        description: "Actualiza a PRO para generar más imágenes",
        variant: "destructive",
      });
      return;
    }

    generateMutation.mutate({
      goalText,
      category: category || undefined,
      selfieBase64: selfiePreview || undefined,
    });
  };

  const handleReset = () => {
    setSelfieFile(null);
    setSelfiePreview(null);
    setGoalText("");
    setCategory("");
    setGeneratedImage(null);
  };

  const handleDownload = async () => {
    if (!generatedImage) return;
    
    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `vision-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      toast({
        title: "Error",
        description: "No se pudo descargar la imagen",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold md:text-3xl">
            Generador de Visión
          </h1>
          <p className="mt-1 text-muted-foreground">
            Sube una selfie. Escribe tu meta. Mírate lográndolo.
          </p>
        </div>
        {!isPremium && (
          <Badge variant="outline" className="gap-1">
            <Zap className="h-3 w-3" />
            {creditsRemaining} créditos restantes
          </Badge>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">1. Sube tu Selfie (opcional)</CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                  selfiePreview
                    ? "border-primary bg-primary/5"
                    : "border-muted-foreground/25 hover:border-primary/50"
                }`}
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => document.getElementById("selfie-input")?.click()}
                data-testid="dropzone-selfie"
              >
                <input
                  id="selfie-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileSelect}
                />
                {selfiePreview ? (
                  <img
                    src={selfiePreview}
                    alt="Tu selfie"
                    className="max-h-48 rounded-lg object-contain"
                  />
                ) : (
                  <>
                    <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Arrastra una imagen o haz clic para subir
                    </p>
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">2. Describe tu Meta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Textarea
                placeholder="Ej: Cruzando la línea de meta del maratón de Nueva York, sudando, feliz, con mi medalla..."
                value={goalText}
                onChange={(e) => setGoalText(e.target.value)}
                rows={4}
                data-testid="textarea-goal"
              />
              <div className="flex flex-wrap gap-2">
                <Label className="text-xs text-muted-foreground">
                  Categoría:
                </Label>
                {["Salud", "Carrera", "Viaje", "Negocio"].map((tag) => (
                  <Badge
                    key={tag}
                    variant={category === tag ? "default" : "outline"}
                    className="cursor-pointer text-xs"
                    onClick={() => setCategory(category === tag ? "" : tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              className="flex-1"
              onClick={handleGenerate}
              disabled={generateMutation.isPending || !goalText.trim()}
              data-testid="button-generate"
            >
              {generateMutation.isPending ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generar Visión
                </>
              )}
            </Button>
            <Button variant="outline" onClick={handleReset} data-testid="button-reset">
              Reiniciar
            </Button>
          </div>
        </div>

        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-lg">Tu Visión</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col">
            {generatedImage ? (
              <div className="space-y-4">
                <div className="overflow-hidden rounded-lg">
                  <img
                    src={generatedImage}
                    alt="Tu visión generada"
                    className="w-full object-cover"
                    data-testid="img-generated-vision"
                  />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={handleDownload} data-testid="button-download">
                    <Download className="mr-2 h-4 w-4" />
                    Descargar
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center rounded-lg bg-muted/50 py-12">
                <ImageIcon className="mb-3 h-12 w-12 text-muted-foreground/50" />
                <p className="text-center text-sm text-muted-foreground">
                  Tu imagen de visión aparecerá aquí
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
