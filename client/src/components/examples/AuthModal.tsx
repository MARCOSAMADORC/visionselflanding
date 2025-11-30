import { useState } from "react";
import { AuthModal } from "../AuthModal";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";

export default function AuthModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Abrir Modal</Button>
      <AuthModal
        open={open}
        onOpenChange={setOpen}
        onSuccess={() => console.log("Auth success")}
      />
      <Toaster />
    </>
  );
}
