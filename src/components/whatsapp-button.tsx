import { MessageCircle } from "lucide-react";

export function WhatsappButton() {
  return (
    <a
      href="https://wa.me/971551543909?text=Hello%20Alihoson%20Decor%2C%20I%27d%20like%20a%20free%20quote."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--whatsapp)] text-white shadow-elegant transition-smooth hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" />
      <span className="absolute -inset-1 -z-10 animate-ping rounded-full bg-[var(--whatsapp)] opacity-30" />
    </a>
  );
}