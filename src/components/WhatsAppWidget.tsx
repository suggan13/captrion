import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export function WhatsAppWidget() {
  return (
    <a
      href={COMPANY_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Captrion Corporation on WhatsApp at ${COMPANY_INFO.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-white text-[#0B4EA2] border border-slate-200 shadow-lg hover:border-[#0B4EA2] hover:bg-[#EFF6FC] flex items-center justify-center transition-colors"
    >
      <MessageCircle className="w-6 h-6 text-[#16A34A]" aria-hidden="true" />
    </a>
  );
}
