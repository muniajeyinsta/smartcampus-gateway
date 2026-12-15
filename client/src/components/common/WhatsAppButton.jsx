import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../../utils/config.js';

export default function WhatsAppButton() {
  const href = whatsappLink();
  if (!href) return null; // hidden until a real number is configured
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
       title="Need Help? Chat With Us."
       className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lift transition-colors hover:bg-brand-secondary">
      <MessageCircle size={26} />
    </a>
  );
}
