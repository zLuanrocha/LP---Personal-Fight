import {WHATSAPP_URL} from '../config/whatsapp';
import {Reveal} from './Reveal';
import {WhatsAppIcon} from './WhatsAppIcon';

export function FinalCta() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#252525] py-16 sm:py-24 lg:py-28"
    >
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#E57373]">
          SEU PRÓXIMO PASSO
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl font-heading text-[clamp(1.7rem,3.8vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em] text-white [text-wrap:balance]">
          Que tal experimentar uma nova forma de treinar?
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[15px] font-normal leading-relaxed text-[#D4D4D2] sm:text-lg">
          Me conte o que você procura e vamos conversar sobre a melhor maneira
          de começar.
        </p>

        <div className="mt-8 sm:mt-9 flex justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 sm:gap-3 rounded-sm bg-[#A52A2A] px-4 sm:px-9 py-4 text-center text-xs sm:text-base font-semibold tracking-[0.04em] text-white transition-colors duration-200 hover:bg-[#B83232] active:bg-[#8E2222] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>VAMOS CONVERSAR PELO WHATSAPP</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
