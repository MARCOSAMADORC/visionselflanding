import { Hero } from "../landing/Hero";

export default function HeroExample() {
  return (
    <Hero
      onGetStarted={() => console.log("Get started clicked")}
      onLearnMore={() => console.log("Learn more clicked")}
    />
  );
}
