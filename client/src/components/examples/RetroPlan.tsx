import { RetroPlan } from "../dashboard/RetroPlan";
import { Toaster } from "@/components/ui/toaster";

export default function RetroPlanExample() {
  return (
    <div className="p-6">
      <RetroPlan />
      <Toaster />
    </div>
  );
}
