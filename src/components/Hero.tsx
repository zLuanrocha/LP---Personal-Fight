import {motion} from 'motion/react';
import {useEffect, useState} from 'react';
import {WHATSAPP_URL} from '../config/whatsapp';
import {HERO_MEDIA} from '../data/content';
import {ResilientImage} from './ResilientImage';
import {WhatsAppIcon} from './WhatsAppIcon';

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(min-width: 1024px)').matches
      : true
  );

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = (event: MediaQueryListEvent) => {
      setIsDesktop(event.matches);
    };
    setIsDesktop(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export function Hero() {
  const isDesktop = useIsDesktop();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 bg-[#252525]"
    >
      {/* Imagem de fundo no mobile para manter a seção compacta e sem duplicação no DOM */}
      {!isDesktop && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <ResilientImage
            src={HERO_MEDIA.image}
            alt=""
            width={HERO_MEDIA.width}
            height={HERO_MEDIA.height}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_22%]"
          />
          <div className="absolute inset-0 bg-[#252525]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252525] via-[#252525]/70 via-45% to-[#252525]/40" />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8">
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 flex flex-col justify-center lg:col-span-6"
          >
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[#E57373]">
              PERSONAL FIGHT | MUAY THAI
            </p>

            <h1 className="mt-3 sm:mt-4 font-heading text-[clamp(1.95rem,4.1vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-white [text-wrap:balance]">
              O seu treino de Muay Thai. Do seu jeito.
            </h1>

            <p className="mt-5 sm:mt-6 max-w-xl text-[15px] font-normal leading-relaxed text-[#D4D4D2] sm:text-lg">
              Sou Luan Rocha, instrutor de Muay Thai e responsável pelos
              treinamentos. Meu trabalho é proporcionar uma experiência de
              treinamento individual, respeitando o momento, os objetivos e a
              evolução de cada aluno.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col items-start gap-3.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 sm:gap-3 rounded-sm bg-[#A52A2A] px-4 sm:px-7 py-3.5 text-center text-xs sm:text-sm font-semibold tracking-[0.04em] text-white transition-colors duration-200 hover:bg-[#B83232] active:bg-[#8E2222] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>CONVERSE COMIGO PELO WHATSAPP</span>
              </a>
            </div>
          </motion.div>

          {isDesktop && (
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="flex justify-end lg:col-span-6"
            >
              <div className="group relative aspect-[4/5] w-full max-w-[500px] overflow-hidden bg-[#252525]">
                <ResilientImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  width={HERO_MEDIA.width}
                  height={HERO_MEDIA.height}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_26%] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] motion-reduce:group-hover:scale-100"
                />
                {/* Transição suave nas quatro bordas integrando a fotografia ao fundo grafite #252525 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#252525] via-[#252525]/25 via-25% to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#252525]/80 via-transparent via-22% to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#252525] via-[#252525]/25 via-25% to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#252525]/85 via-transparent via-22% to-transparent"
                />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
