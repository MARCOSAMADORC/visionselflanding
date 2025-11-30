import { Header } from "../landing/Header";

export default function HeaderExample() {
  return (
    <Header
      onLogin={() => console.log("Login clicked")}
      onBookAccess={() => console.log("Book access clicked")}
    />
  );
}
