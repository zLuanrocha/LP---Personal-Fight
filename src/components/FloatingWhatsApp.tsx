import {WHATSAPP_URL} from '../config/whatsapp';
import {WhatsAppIcon} from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      title="Falar pelo WhatsApp"
      className="fixed bottom-20 right-5 z-40 inline-flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#A52A2A] text-white shadow-lg shadow-[#252525]/25 ring-1 ring-white/20 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#8E2222] active:bg-[#7A1D1D] motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#252525] sm:right-6"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
