import { FeatureShowcase } from "../landing/FeatureShowcase";

export default function FeatureShowcaseExample() {
  return <FeatureShowcase onTryFeature={(f) => console.log("Try feature:", f)} />;
}
