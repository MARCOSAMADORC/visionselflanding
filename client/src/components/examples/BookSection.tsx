import { BookSection } from "../landing/BookSection";
import { Toaster } from "@/components/ui/toaster";

export default function BookSectionExample() {
  return (
    <>
      <BookSection onRedeem={(id) => console.log("Redeemed:", id)} />
      <Toaster />
    </>
  );
}
