import { PricingSection } from "../landing/PricingSection";

export default function PricingSectionExample() {
  return <PricingSection onSelectPlan={(p) => console.log("Selected plan:", p)} />;
}
