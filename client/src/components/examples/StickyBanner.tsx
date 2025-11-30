import { StickyBanner } from "../landing/StickyBanner";

export default function StickyBannerExample() {
  return <StickyBanner onClaim={() => console.log("Claim bonus clicked")} />;
}
