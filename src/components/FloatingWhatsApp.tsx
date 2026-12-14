import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { trackContact } from '../utils/metaPixel';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Namaste Arogyansh Ayurvedic! I would like to know more about your products and order on WhatsApp.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackContact('Floating WhatsApp Button')}
      aria-label="Chat with Arogyansh Ayurvedic on WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-12 px-4 sm:px-5 rounded-full bg-[#16823F] hover:bg-[#126C34] text-white shadow-lg border border-white/20 flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133A22] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-[13.5px] font-bold whitespace-nowrap">
        Order on WhatsApp
      </span>
    </a>
  );
};
