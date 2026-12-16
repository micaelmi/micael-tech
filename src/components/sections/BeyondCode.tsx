import { motion } from 'framer-motion';
import { BEYOND_ITEMS } from '../../data/portfolio';

export function BeyondCode() {
  return (
    <section id="lab" className="relative py-20 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 space-y-3"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-[#FF6B4A]">
            // beyond_the_terminal
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F6FB]">
              Beyond the Terminal
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl">
              What keeps the curiosity sharp away from pull requests and terminal logs.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BEYOND_ITEMS.map((item, idx) => {
            const isCyan = item.accent === 'cyan';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`glass-card rounded-3xl p-6 sm:p-7 flex flex-col gap-3 transition-colors ${
                  isCyan
                    ? 'hover:border-[#00F0FF]/40'
                    : 'hover:border-[#FF6B4A]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-2xl text-xl border ${
                      isCyan
                        ? 'bg-[#00F0FF]/10 border-[#00F0FF]/25'
                        : 'bg-[#FF6B4A]/10 border-[#FF6B4A]/25'
                    }`}
                    aria-hidden="true"
                  >
                    {item.emoji}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#F4F6FB]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
