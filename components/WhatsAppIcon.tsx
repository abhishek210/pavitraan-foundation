import { MessageCircle } from "lucide-react";

/** Line-style chat icon used for WhatsApp buttons */
export default function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return <MessageCircle className={className} aria-hidden />;
}
