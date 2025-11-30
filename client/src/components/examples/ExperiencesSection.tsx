import { ExperiencesSection } from "../landing/ExperiencesSection";

export default function ExperiencesSectionExample() {
  return <ExperiencesSection onRegister={(e) => console.log("Register:", e)} />;
}
