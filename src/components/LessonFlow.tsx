import {LESSON_STEPS} from '../data/content';
import {Reveal} from './Reveal';

export function LessonFlow() {
  return (
    <section
      id="na-pratica"
      className="border-b border-[#252525]/10 bg-[#F2F2F0] py-14 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#A52A2A]">
            Na Prática
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.65rem,3.2vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#252525] [text-wrap:balance]">
            Como funciona uma aula de Muay Thai.
          </h2>
          <p className="mt-4 text-sm font-normal leading-relaxed text-[#666666] sm:text-base">
            Do aquecimento ao condicionamento final, cada etapa tem uma função
            clara para você evoluir com segurança.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-5 lg:mt-12 lg:gap-8">
          {LESSON_STEPS.map((step) => (
            <article
              key={step.id}
              className="flex flex-col rounded-sm border border-[#252525]/10 bg-[#FFFFFF] p-5 sm:p-6 lg:p-7 shadow-[0_6px_26px_rgba(37,37,37,0.04)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#252525]/20 hover:shadow-[0_12px_28px_rgba(37,37,37,0.08)] motion-reduce:hover:translate-y-0"
            >
              <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#A52A2A]">
                {step.label}
              </span>

              <h3 className="mt-5 font-heading text-xl font-semibold leading-snug tracking-[-0.015em] text-[#252525] [text-wrap:balance]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm font-normal leading-relaxed text-[#666666] sm:text-[15px]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
