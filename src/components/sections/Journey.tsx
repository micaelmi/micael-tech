import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import {
  JOURNEY_MILESTONES,
  TRAJECTORY_LOCATIONS,
  type TrajectoryLocationId,
} from '../../data/portfolio';
import { JourneyGlobe } from '../canvas/JourneyGlobe';

interface JourneyProps {
  is3DEnabled: boolean;
}

export function Journey({ is3DEnabled }: JourneyProps) {
  const [activeLocation, setActiveLocation] = useState<TrajectoryLocationId>('br');
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    JOURNEY_MILESTONES[0].id,
  );
  const manualLockUntilRef = useRef<number>(0);
  const milestoneRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Scroll synchronization: highlight active milestone and rotate the globe toward its city
  useEffect(() => {
    const elements = JOURNEY_MILESTONES.map((m) => milestoneRefs.current[m.id]).filter(
      Boolean,
    ) as HTMLDivElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualLockUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-milestone-id');
            const loc = entry.target.getAttribute('data-location-id') as TrajectoryLocationId | null;
            if (id) setActiveMilestoneId(id);
            if (loc) setActiveLocation(loc);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectLocation = (id: TrajectoryLocationId) => {
    manualLockUntilRef.current = Date.now() + 2500;
    setActiveLocation(id);
    const matching = JOURNEY_MILESTONES.find((m) => m.locationId === id);
    if (matching) {
      setActiveMilestoneId(matching.id);
    }
  };

  const currentLocMeta =
    TRAJECTORY_LOCATIONS.find((l) => l.id === activeLocation) ??
    TRAJECTORY_LOCATIONS[0];

  return (
    <section id="journey" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-14 space-y-3"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-[#00F0FF]">
            // experience_and_highlights
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F6FB]">
              Experience &amp; Highlights
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl">
              From competitive programming marathons and industrial IoT in Brazil, through a completed chapter in Melbourne, to independent product engineering back home.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Sticky Interactive 3D Journey Globe Companion (BR <-> AU) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="glass-card rounded-3xl p-5 sm:p-6 border border-white/10">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <Compass className="w-4 h-4" />
                  <span>// global_trajectory</span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  BR ↔ AU
                </span>
              </div>

              {/* Strictly Framed Globe Viewport */}
              <div className="relative h-[300px] sm:h-[340px] w-full rounded-2xl bg-[#090B10]/85 border border-white/8 overflow-hidden">
                <JourneyGlobe
                  activeLocation={activeLocation}
                  onSelectLocation={handleSelectLocation}
                  is3DEnabled={is3DEnabled}
                  mode="journey"
                />
              </div>

              {/* Interactive BR <-> AU Trajectory Selector Pills */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {TRAJECTORY_LOCATIONS.map((loc) => {
                  const active = loc.id === activeLocation;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => handleSelectLocation(loc.id)}
                      className={`font-mono text-[11px] px-3 py-2 rounded-xl border transition-all cursor-pointer truncate ${
                        active
                          ? 'bg-[#090B10] text-[#F4F6FB] border-white/35 shadow-[0_0_18px_rgba(56,189,248,0.2)]'
                          : 'bg-white/[0.03] text-[#94A3B8] border-white/10 hover:text-[#F4F6FB] hover:border-white/25'
                      }`}
                      style={{
                        borderColor: active ? loc.color : undefined,
                      }}
                    >
                      <span
                        className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                        style={{ backgroundColor: loc.color }}
                      />
                      {loc.label}
                    </button>
                  );
                })}
              </div>

              {/* Active Location Telemetry Readout */}
              <div className="mt-4 pt-3.5 border-t border-white/10 flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-semibold text-[#F4F6FB]">
                    {currentLocMeta.city}, {currentLocMeta.country}
                  </p>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {currentLocMeta.chapter}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#94A3B8] whitespace-nowrap shrink-0 mt-0.5">
                  {currentLocMeta.coordinatesLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Vertical Timeline */}
          <div className="lg:col-span-7 relative pl-6 sm:pl-10">
            {/* Vertical Spine */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-[#38BDF8]/65 via-[#FB7185]/45 to-transparent"
            />

            <div className="space-y-6">
              {JOURNEY_MILESTONES.map((item, idx) => {
                const isCyan = item.accent === 'cyan';
                const isActive = activeMilestoneId === item.id;

                return (
                  <motion.div
                    key={item.id}
                    ref={(el) => {
                      milestoneRefs.current[item.id] = el;
                    }}
                    data-milestone-id={item.id}
                    data-location-id={item.locationId}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    onMouseEnter={() => {
                      setActiveMilestoneId(item.id);
                      setActiveLocation(item.locationId);
                    }}
                    className="relative"
                  >
                    {/* Glowing Timeline Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[22px] sm:-left-[30px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#090B10] transition-transform ${
                        isActive ? 'scale-125' : ''
                      } ${
                        isCyan
                          ? 'bg-[#38BDF8] shadow-[0_0_14px_#38BDF8]'
                          : 'bg-[#FB7185] shadow-[0_0_14px_#FB7185]'
                      }`}
                    />

                    <div
                      className={`glass-card rounded-3xl p-6 sm:p-7 transition-colors ${
                        isActive
                          ? isCyan
                            ? 'border-[#38BDF8]/40'
                            : 'border-[#FB7185]/40'
                          : 'hover:border-white/20'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-mono text-xs font-semibold px-2.5 py-1 rounded-lg border ${
                            isCyan
                              ? 'text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/25'
                              : 'text-[#FB7185] bg-[#FB7185]/10 border-[#FB7185]/25'
                          }`}
                        >
                          {item.period}
                        </span>

                        <span className="font-mono text-xs text-[#94A3B8]">
                          {item.locationOrOrg}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F4F6FB] mt-2">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#94A3B8] mt-2.5">
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-4">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#090B10]/75 border border-white/10 text-[#94A3B8]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
