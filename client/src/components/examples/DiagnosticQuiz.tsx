import { DiagnosticQuiz } from "../landing/DiagnosticQuiz";

export default function DiagnosticQuizExample() {
  return <DiagnosticQuiz onSelect={(choice) => console.log("Selected:", choice)} />;
}
