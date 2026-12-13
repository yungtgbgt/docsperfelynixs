import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRightPixelIcon, DocsPixelIcon, MinusPixelIcon, PlusPixelIcon } from "./pixel-icons";
import { ScrollReveal } from "./ScrollReveal";

export interface FaqItem {
  question: string;
  answer: string;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FaqAccordion({
  items,
  onViewDocs,
}: {
  items: FaqItem[];
  onViewDocs?: () => void;
}) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);

  return (
    <section id="faqs" className="bg-[var(--hermes-paper)] text-[var(--hw-teams-ink)] py-[76px]">
      <div className="mx-auto w-full px-[var(--hw-teams-pad-x)] max-w-[calc(670px+2*var(--hw-teams-pad-x))] flex flex-col gap-5">
        <ScrollReveal>
          <div className="flex w-full items-center gap-3 pb-5">
            <h2
              className="hw-display-heading"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.75rem)" }}
            >
              FAQs
            </h2>
            <DocsPixelIcon className="size-6 shrink-0 text-[#B85635] dark:text-[#E6A084]" />
            {onViewDocs ? (
              <button
                type="button"
                onClick={onViewDocs}
                className="group hw-mono ml-auto shrink-0 inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                <span>View Docs</span>
                <ArrowRightPixelIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </button>
            ) : (
              <a
                href="#install"
                className="group hw-mono ml-auto shrink-0 inline-flex items-center gap-1.5 px-2 py-2 text-xs font-medium underline underline-offset-4 hover:opacity-75"
              >
                <span>View Docs</span>
                <ArrowRightPixelIcon className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </ScrollReveal>

        <div className="flex flex-col border-b border-dotted border-[#B85635]/40 dark:border-[#E39476]/35">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className="border-t border-dotted border-[#B85635]/40 dark:border-[#E39476]/35 py-4 transition-colors duration-150"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="group flex min-h-[42px] w-full items-center gap-3 text-left text-[#B85635] dark:text-[#EDB59E] cursor-pointer"
                  >
                    <span className="flex-1 text-[18px] sm:text-[20px] leading-[1.38] font-normal transition-transform duration-200 group-hover:translate-x-1">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: EASE_OUT }}
                      className="grid size-6 place-items-center shrink-0"
                    >
                      {isOpen ? (
                        <MinusPixelIcon className="size-3.5" />
                      ) : (
                        <PlusPixelIcon className="size-3.5" />
                      )}
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.26, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pb-2 text-[15px] sm:text-base leading-[1.6] opacity-90 whitespace-pre-line">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
