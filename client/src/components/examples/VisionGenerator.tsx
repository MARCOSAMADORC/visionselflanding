import { VisionGenerator } from "../dashboard/VisionGenerator";
import { Toaster } from "@/components/ui/toaster";

export default function VisionGeneratorExample() {
  return (
    <div className="p-6">
      <VisionGenerator isPremium={false} creditsRemaining={2} />
      <Toaster />
    </div>
  );
}
