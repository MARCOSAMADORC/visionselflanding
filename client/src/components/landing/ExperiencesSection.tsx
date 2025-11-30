import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Video, Users, ArrowRight } from "lucide-react";
import retreatImage from "@assets/generated_images/retreat_experience_image.png";

interface ExperiencesSectionProps {
  onRegister?: (experience: string) => void;
}

export function ExperiencesSection({ onRegister }: ExperiencesSectionProps) {
  // todo: remove mock functionality
  const experiences = [
    {
      id: "workshop",
      type: "online",
      icon: Video,
      title: "Workshop: Diseña tu 2026",
      description:
        "Taller online en vivo de 3 horas donde implementarás el método VisionSelf paso a paso.",
      date: "15 Enero 2026",
      spots: 50,
      price: "Gratis con el libro",
    },
    {
      id: "retiro",
      type: "presencial",
      icon: MapPin,
      title: "Retiro VisionSelf",
      description:
        "Inmersión total de 3 días. Desconecta para reconectar con tu visión en un entorno natural único.",
      date: "20-22 Marzo 2026",
      location: "Sierra de Madrid",
      spots: 20,
      price: "desde €497",
    },
    {
      id: "charla",
      type: "corporativo",
      icon: Users,
      title: "Charlas Corporativas",
      description:
        "Contrata a Marcos Amador para inspirar a tu equipo con las técnicas de VisionSelf.",
      availability: "Bajo demanda",
      price: "Consultar",
    },
  ];

  return (
    <section id="eventos" className="bg-muted/30 py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-4">
            Experiencias
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Lleva tu Transformación al Siguiente Nivel
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Workshops online, retiros presenciales y charlas corporativas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp) => (
            <Card key={exp.id} className="flex flex-col overflow-hidden">
              {exp.id === "retiro" && (
                <div className="relative h-40">
                  <img
                    src={retreatImage}
                    alt="Retiro VisionSelf"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>
              )}
              <CardHeader className="flex-row items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <exp.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2">
                    {exp.type === "online" && "Online"}
                    {exp.type === "presencial" && "Presencial"}
                    {exp.type === "corporativo" && "Corporativo"}
                  </Badge>
                  <CardTitle className="text-lg">{exp.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="flex-1 text-sm text-muted-foreground">
                  {exp.description}
                </p>
                <div className="space-y-2 text-sm">
                  {exp.date && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {exp.date}
                    </div>
                  )}
                  {exp.location && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {exp.location}
                    </div>
                  )}
                  {exp.availability && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {exp.availability}
                    </div>
                  )}
                  {exp.spots && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      {exp.spots} plazas disponibles
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4 pt-2">
                  <span className="font-semibold">{exp.price}</span>
                  <Button
                    onClick={() => onRegister?.(exp.id)}
                    data-testid={`button-register-${exp.id}`}
                  >
                    {exp.id === "charla" ? "Contactar" : "Reservar"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
