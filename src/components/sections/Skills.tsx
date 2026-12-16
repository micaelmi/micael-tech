import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Cpu, Server, Sparkles, Terminal } from 'lucide-react';
import { SKILL_DOMAINS } from '../../data/portfolio';

const DOMAIN_ICONS = {
  frontend: Sparkles,
  backend: Server,
  devops: Terminal,
  hardware: Cpu,
  ai: Bot,
} as const;

export function Skills() {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');

  const visibleDomains =
    selectedDomain === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((d) => d.id === selectedDomain);

  return (
    <section id="stack" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-10 space-y-3"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-[#FF6B4A]">
            // engineering_matrix
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F6FB]">
              The Stack
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl">
              From interactive 3D frontends and type-safe APIs to self-hosted VPS infrastructure and ESP32 microcontrollers.
            </p>
          </div>
        </motion.div>

        {/* Interactive Domain Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill domains"
          className="flex flex-wrap gap-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDomain === 'all'}
            onClick={() => setSelectedDomain('all')}
            className={`relative font-mono text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
              selectedDomain === 'all'
                ? 'text-[#07090E] font-semibold'
                : 'text-[#94A3B8] hover:text-[#F4F6FB] glass-pill'
            }`}
          >
            {selectedDomain === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-[#00F0FF]"
              />
            )}
            <span className="relative z-10">All Domains</span>
          </button>

          {SKILL_DOMAINS.map((domain) => {
            const active = selectedDomain === domain.id;
            return (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(domain.id)}
                className={`relative font-mono text-xs px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
                  active
                    ? 'text-[#07090E] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F4F6FB] glass-pill'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className={`absolute inset-0 rounded-xl ${
                      domain.accent === 'cyan' ? 'bg-[#00F0FF]' : 'bg-[#FF6B4A]'
                    }`}
                  />
                )}
                <span className="relative z-10">{domain.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Domain Cards */}
        <div
          className={`grid gap-6 ${
            visibleDomains.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visibleDomains.map((domain, idx) => {
            const Icon =
              DOMAIN_ICONS[domain.id as keyof typeof DOMAIN_ICONS] ?? Terminal;
            const isCyan = domain.accent === 'cyan';

            return (
              <motion.div
                key={domain.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`glass-card rounded-3xl p-6 sm:p-7 transition-colors ${
                  domain.wide && visibleDomains.length > 1 ? 'md:col-span-2' : ''
                } ${
                  isCyan
                    ? 'hover:border-[#00F0FF]/35'
                    : 'hover:border-[#FF6B4A]/35'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        isCyan
                          ? 'bg-[#00F0FF]/10 border-[#00F0FF]/25 text-[#00F0FF]'
                          : 'bg-[#FF6B4A]/10 border-[#FF6B4A]/25 text-[#FF6B4A]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F4F6FB]">
                        {domain.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#94A3B8] mt-0.5">
                        {domain.description}
                      </p>
                    </div>
                  </div>
                </div>

                {domain.groups && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                    {domain.groups.map((group) => (
                      <div key={group.label} className="space-y-2.5">
                        <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00F0FF]">
                          {group.label}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {group.skills.map((skill) => (
                            <span
                              key={skill}
                              className="font-mono text-xs px-3 py-1.5 rounded-xl border bg-[#07090E]/70 border-white/10 text-[#F4F6FB]/90 hover:border-[#00F0FF]/45 hover:text-[#00F0FF] hover:bg-[#00F0FF]/10 transition-all"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className={`flex flex-wrap gap-2 pt-2 ${domain.groups ? 'hidden' : ''}`}>
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`font-mono text-xs px-3 py-1.5 rounded-xl border transition-all ${
                        isCyan
                          ? 'bg-[#07090E]/70 border-white/10 text-[#F4F6FB]/90 hover:border-[#00F0FF]/45 hover:text-[#00F0FF] hover:bg-[#00F0FF]/10'
                          : 'bg-[#07090E]/70 border-white/10 text-[#F4F6FB]/90 hover:border-[#FF6B4A]/45 hover:text-[#FF6B4A] hover:bg-[#FF6B4A]/10'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
