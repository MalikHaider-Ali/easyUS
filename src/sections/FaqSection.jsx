import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/taxData.js';

export function FaqSection({ reducedMotion, theme = 'editorial' }) {
  const isLedger = theme === 'ledger';
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className={`py-20 lg:py-24 ${isLedger ? 'bg-ivory text-charcoal' : 'bg-white text-navy'}`}
    >
      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p
            className={`text-xs font-semibold tracking-wider uppercase ${
              isLedger ? 'text-brass-dark' : 'text-red'
            }`}
          >
            Frequently Asked Questions
          </p>
          <h2
            className={`mt-2 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
              isLedger ? 'text-charcoal' : 'text-navy'
            }`}
          >
            Answers for expats &amp; international founders
          </h2>
        </motion.div>

        <div
          className={`mt-12 divide-y border-y ${
            isLedger
              ? 'divide-ledger-border border-ledger-border'
              : 'divide-border-hairline border-border-hairline'
          }`}
        >
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: reducedMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="py-5"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`answer-${item.id}`}
                  className={`group flex w-full items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    isLedger
                      ? 'focus-visible:outline-obsidian'
                      : 'focus-visible:outline-navy'
                  }`}
                >
                  <span
                    className={`font-display text-lg font-semibold transition-colors sm:text-xl ${
                      isLedger
                        ? 'text-charcoal group-hover:text-brass-dark'
                        : 'text-navy group-hover:text-red'
                    }`}
                  >
                    {item.question}
                  </span>
                  <motion.span
                    animate={reducedMotion ? undefined : { rotate: isOpen ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isOpen
                        ? isLedger
                          ? 'border-obsidian bg-obsidian text-brass'
                          : 'border-red bg-red text-white'
                        : isLedger
                        ? 'border-ledger-border bg-parchment text-charcoal group-hover:border-charcoal'
                        : 'border-border-hairline bg-off-white text-navy group-hover:border-navy'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    )}
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`answer-${item.id}`}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pt-3 pr-10 text-sm leading-relaxed sm:text-base ${
                          isLedger ? 'text-stone-muted' : 'text-slate-muted'
                        }`}
                      >
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
