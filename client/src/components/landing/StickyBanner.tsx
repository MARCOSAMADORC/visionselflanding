import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Flame } from "lucide-react";

interface StickyBannerProps {
  onClaim?: () => void;
}

export function StickyBanner({ onClaim }: StickyBannerProps) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-primary px-4 py-2 text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2 text-center text-sm md:gap-4 md:text-base">
        <span className="flex items-center gap-1">
          <Flame className="h-4 w-4 text-orange-300" />
          <span className="font-semibold">PREVENTA EXCLUSIVA:</span>
        </span>
        <span className="hidden sm:inline">
          Compra el libro en Amazon y recibe acceso GRATIS al Workshop + PDF del Manifiesto
        </span>
        <span className="sm:hidden">
          Bonus gratis con tu compra
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={onClaim}
          className="ml-2"
          data-testid="button-claim-bonus"
        >
          Canjear Bonus
        </Button>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100"
        data-testid="button-close-banner"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
