import {ChevronDown} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/content';
import {Reveal} from './Reveal';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="border-b border-[#252525]/10 bg-[#E5E5E3] py-14 sm:py-20 lg:py-24"
    >
      <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#A52A2A]">
              Dúvidas e contato
            </p>
            <h2 className="mt-3 font-heading text-[clamp(1.65rem,3.2vw,2.625rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#252525] [text-wrap:balance]">
              Tire suas dúvidas
            </h2>
            <p className="mt-4 max-w-sm text-sm font-normal leading-relaxed text-[#666666] sm:text-[15px]">
              Respostas diretas para tirar qualquer dúvida antes de conversar e
              dar o primeiro passo no seu treinamento.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#252525]/12 border-y border-[#252525]/12">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openId === item.id;
                const buttonId = `faq-trigger-${item.id}`;
                const panelId = `faq-panel-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[58px] w-full items-center justify-between gap-3 sm:gap-4 py-4 sm:py-5 text-left transition-colors duration-200 hover:text-[#252525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A52A2A]"
                      >
                        <span className="flex items-baseline gap-3 sm:gap-3.5 pr-1 sm:pr-2">
                          <span className="font-mono text-xs font-medium text-[#A52A2A] tabular-nums shrink-0">
                            0{idx + 1}.
                          </span>
                          <span className="font-heading text-[15px] sm:text-lg font-semibold text-[#252525]">
                            {item.question}
                          </span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                            isOpen
                              ? 'rotate-180 text-[#A52A2A]'
                              : 'text-[#666666]'
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{opacity: 0, height: 0}}
                          animate={{opacity: 1, height: 'auto'}}
                          exit={{opacity: 0, height: 0}}
                          transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-5 sm:pb-6 pl-7 sm:pl-9 pr-2 sm:pr-4 text-sm font-normal leading-relaxed text-[#666666] sm:text-[15px]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
