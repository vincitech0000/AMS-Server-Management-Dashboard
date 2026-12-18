import { MessageCircle, MessageSquare } from 'lucide-react';
import { SITE, whatsappLink } from '@/config/site';

export function FloatingContact() {
  return (
    <div className="fixed bottom-8 right-8 z-[60] flex flex-col gap-4">
      <a
        href={SITE.telegramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on Telegram"
        className="rounded-full border-4 border-slate-900 bg-[#0088cc] p-4 text-white shadow-2xl transition-transform hover:scale-110"
      >
        <MessageSquare className="h-6 w-6" aria-hidden="true" />
      </a>
      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="rounded-full border-4 border-slate-900 bg-[#25D366] p-4 text-white shadow-2xl transition-transform hover:scale-110"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </div>
  );
}
