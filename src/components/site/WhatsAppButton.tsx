import { MessageCircle } from "lucide-react";

import { SITE } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={SITE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Liker's Software Solutions on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-[2px] border border-ink/15 bg-paper px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-ink shadow-[0_12px_40px_-16px_rgba(13,17,23,0.45)] transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
