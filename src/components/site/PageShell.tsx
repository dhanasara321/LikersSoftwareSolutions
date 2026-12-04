import type { ReactNode } from "react";

import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import WhatsAppButton from "./WhatsAppButton";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
