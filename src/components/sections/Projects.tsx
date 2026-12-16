import { type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Cpu, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/portfolio';
import { GitHubIcon } from '../ui/BrandIcons';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  is3DEnabled: boolean;
}

function ProjectCard({ project, index, is3DEnabled }: ProjectCardProps) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glareOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 200, damping: 24 });
  const smoothOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 28 });

  // Subtle CSS 3D perspective tilt
  const rotateX = useTransform(smoothY, [0, 1], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-3.5, 3.5]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);

  const isCyan = project.accent === 'cyan';
  const glowColor = isCyan
    ? 'rgba(56, 189, 248, 0.16)'
    : 'rgba(251, 113, 133, 0.16)';

  const glareBackground = useMotionTemplate`radial-gradient(480px circle at ${glareX} ${glareY}, ${glowColor}, transparent 58%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!is3DEnabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    mouseX.set(Math.max(0, Math.min(1, nx)));
    mouseY.set(Math.max(0, Math.min(1, ny)));
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    glareOpacity.set(0);
  };

  const isFlagship = Boolean(project.featured);
  const spanClass = isFlagship
    ? 'lg:col-span-12'
    : index === 1
      ? 'lg:col-span-7'
      : index === 2
        ? 'lg:col-span-5'
        : 'lg:col-span-12';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={spanClass}
    >
      <motion.article
        style={
          is3DEnabled
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`group relative h-full glass-card rounded-3xl ${
          isFlagship
            ? 'p-7 sm:p-10 border-[#00F0FF]/30 shadow-[0_0_60px_-20px_rgba(0,240,255,0.3)]'
            : 'p-6 sm:p-8'
        } flex flex-col justify-between overflow-hidden transition-colors duration-300 ${
          isCyan ? 'hover:border-[#00F0FF]/40' : 'hover:border-[#FF6B4A]/40'
        }`}
      >
        {/* Tactile radial cursor glare sheen */}
        {is3DEnabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              opacity: smoothOpacity,
              background: glareBackground,
            }}
          />
        )}

        <div className="relative z-10 space-y-5">
          {/* Top Row: Category Badge & Index */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              {project.featured ? (
                <Layers
                  className={`w-3.5 h-3.5 ${
                    isCyan ? 'text-[#00F0FF]' : 'text-[#FF6B4A]'
                  }`}
                />
              ) : (
                <Cpu
                  className={`w-3.5 h-3.5 ${
                    isCyan ? 'text-[#00F0FF]' : 'text-[#FF6B4A]'
                  }`}
                />
              )}
              <span
                className={`font-mono text-[11px] font-medium ${
                  isCyan ? 'text-[#00F0FF]' : 'text-[#FF6B4A]'
                }`}
              >
                {project.badge}
              </span>
            </div>

            <span className="font-mono text-xs text-[#475569]">
              0{index + 1}
            </span>
          </div>

          {/* Title & Role */}
          <div>
            <h3
              className={`font-display font-bold text-[#F4F6FB] ${
                isFlagship ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {project.title}
              <span className="block text-base sm:text-lg font-medium text-[#94A3B8] mt-1">
                {project.subtitle}
              </span>
            </h3>
            <p className="font-mono text-xs text-[#475569] mt-2">
              {project.role}
            </p>
          </div>

          {/* Engineering Story */}
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#94A3B8]">
            {project.story}
          </p>

          {/* Feature Highlights */}
          {project.features && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {project.features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-[#090B10]/65 p-4"
                >
                  <h4 className="font-display text-base font-semibold text-[#00F0FF]">
                    {feature.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Stack Tags */}
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#090B10]/80 border border-white/10 text-[#F4F6FB]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Links Footer */}
        <div className="relative z-10 mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
          {project.links.map((link) => {
            const isGitHub =
              link.label.toLowerCase().includes('github') ||
              link.label.toLowerCase().includes('repo');
            const isPrimary = link.variant === 'primary';

            return (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                  isPrimary
                    ? isCyan
                      ? 'bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/35 hover:bg-[#00F0FF]/25'
                      : 'bg-[#FF6B4A]/15 text-[#FF6B4A] border border-[#FF6B4A]/35 hover:bg-[#FF6B4A]/25'
                    : 'bg-white/[0.04] text-[#F4F6FB] border border-white/10 hover:border-white/25 hover:bg-white/10'
                }`}
              >
                {isGitHub ? (
                  <GitHubIcon className="w-3.5 h-3.5" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5" />
                )}
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
              </a>
            );
          })}
        </div>
      </motion.article>
    </motion.div>
  );
}

export function Projects({ is3DEnabled }: { is3DEnabled: boolean }) {
  return (
    <section id="projects" className="relative py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-12 space-y-3"
        >
          <p className="font-mono text-xs tracking-widest uppercase text-[#00F0FF]">
            // selected_builds
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F6FB]">
              Selected Builds
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl">
              Production SaaS products, containerized tournament platforms, and hardware-connected systems shipped end-to-end.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              is3DEnabled={is3DEnabled}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
