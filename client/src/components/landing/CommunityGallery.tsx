import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, Quote } from "lucide-react";
import marathonImage from "@assets/generated_images/marathon_achievement_vision_image.png";
import careerImage from "@assets/generated_images/career_success_vision_image.png";
import baliImage from "@assets/generated_images/bali_travel_vision_image.png";
import entrepreneurImage from "@assets/generated_images/entrepreneur_lifestyle_vision.png";

export function CommunityGallery() {
  // todo: remove mock functionality
  const visionImages = [
    { id: 1, src: marathonImage, category: "Salud" },
    { id: 2, src: careerImage, category: "Carrera" },
    { id: 3, src: baliImage, category: "Viajes" },
    { id: 4, src: entrepreneurImage, category: "Negocio" },
  ];

  const squads = [
    { name: "Squad Maratón 2026", members: 156 },
    { name: "Squad Escritores", members: 89 },
    { name: "Squad Emprendedores", members: 234 },
    { name: "Squad Wellness", members: 178 },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Ana M.",
      text: "Ver mi imagen en Bali me dio la claridad que necesitaba. 6 meses después, estoy aquí escribiendo esto desde la playa.",
      initials: "AM",
    },
    {
      id: 2,
      name: "Carlos R.",
      text: "El Retro-Plan me ayudó a lanzar mi startup. Tener cada paso visualizado cambió todo.",
      initials: "CR",
    },
  ];

  return (
    <section id="comunidad" className="py-12 md:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="mb-8 text-center md:mb-12">
          <Badge variant="outline" className="mb-4">
            Comunidad VisionSelf
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Visiones que se Hacen Realidad
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Miles de personas ya están diseñando su futuro. Únete a la comunidad.
          </p>
        </div>

        <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {visionImages.map((image, index) => (
            <div
              key={image.id}
              className="break-inside-avoid"
              data-testid={`gallery-image-${image.id}`}
            >
              <Card className="group overflow-hidden">
                <div className="relative">
                  <img
                    src={image.src}
                    alt={`Vision ${image.category}`}
                    className="w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <Badge
                    variant="secondary"
                    className="absolute bottom-2 left-2 opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    {image.category}
                  </Badge>
                </div>
              </Card>
              
              {index === 1 && testimonials[0] && (
                <Card className="mt-4">
                  <CardContent className="p-4">
                    <Quote className="mb-2 h-5 w-5 text-primary opacity-50" />
                    <p className="mb-3 text-sm text-muted-foreground">
                      "{testimonials[0].text}"
                    </p>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {testimonials[0].initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{testimonials[0].name}</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {index === 2 && testimonials[1] && (
                <Card className="mt-4">
                  <CardContent className="p-4">
                    <Quote className="mb-2 h-5 w-5 text-primary opacity-50" />
                    <p className="mb-3 text-sm text-muted-foreground">
                      "{testimonials[1].text}"
                    </p>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {testimonials[1].initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{testimonials[1].name}</span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-12">
          <h3 className="mb-4 text-center text-lg font-semibold">Squads Activos</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {squads.map((squad) => (
              <Badge
                key={squad.name}
                variant="outline"
                className="cursor-pointer gap-2 px-4 py-2 hover-elevate"
                data-testid={`badge-squad-${squad.name.toLowerCase().replace(/\s/g, "-")}`}
              >
                <Users className="h-4 w-4" />
                {squad.name}
                <span className="text-muted-foreground">({squad.members})</span>
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
