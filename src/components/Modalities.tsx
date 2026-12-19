import {MODALITIES} from '../data/content';
import {ResilientImage} from './ResilientImage';
import {Reveal} from './Reveal';

export function Modalities() {
  return (
    <section
      id="modalidades"
      className="border-b border-[#252525]/10 bg-[#F2F2F0] py-14 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#A52A2A]">
            Modalidades de atendimento
          </p>
          <h2 className="mt-3 font-heading text-[clamp(1.65rem,3.2vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#252525] [text-wrap:balance]">
            Um treinamento que acompanha a sua rotina.
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5 lg:mt-12 lg:gap-8">
          {MODALITIES.map((modality) => (
            <article
              key={modality.id}
              className="group flex flex-col overflow-hidden rounded-md bg-[#FFFFFF] shadow-[0_6px_26px_rgba(37,37,37,0.06)] ring-1 ring-[#252525]/[0.04] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(37,37,37,0.10)] motion-reduce:hover:translate-y-0"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E5E5E3]">
                <ResilientImage
                  src={modality.image}
                  alt={modality.imageAlt}
                  width={modality.width}
                  height={modality.height}
                  className={`h-full w-full object-cover ${modality.imagePosition ?? 'object-center'} transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] motion-reduce:group-hover:scale-100`}
                />
              </div>

              <div className="flex flex-1 flex-col px-5 pt-6 pb-6 sm:px-6 lg:px-7 lg:pt-8 lg:pb-8">
                <h3 className="font-heading text-xl font-semibold tracking-[-0.015em] text-[#252525]">
                  {modality.title}
                </h3>
                <p className="mt-3 text-sm font-normal leading-relaxed text-[#666666] sm:text-[15px]">
                  {modality.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
