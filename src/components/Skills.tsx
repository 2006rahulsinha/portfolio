import { motion } from 'framer-motion';
import {
  Atom,
  FileCode,
  Palette,
  Sparkles,
  Box,
  Globe,
  Server,
  Database,
  Cloud,
  Zap,
  Network,
  Terminal,
  GitBranch,
  Container,
  Wind,
  CheckCircle,
  PenTool,
  CloudLightning,
  type LucideIcon,
} from 'lucide-react';
import { skillCategories } from '../data/content';
import { SectionHeading } from './ui';

const iconMap: Record<string, LucideIcon> = {
  Atom,
  FileCode,
  Palette,
  Sparkles,
  Box,
  Globe,
  Server,
  Database,
  Cloud,
  Zap,
  Network,
  Terminal,
  GitBranch,
  Container,
  Wind,
  CheckCircle,
  PenTool,
  CloudLightning,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-30 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="03" title="Skills & Stack" />

        <div className="mt-16 space-y-16">
          {skillCategories.map((category, catIdx) => (
            <div key={category.name}>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5 }}
                className="text-sm font-semibold tracking-widest uppercase text-accent mb-8"
              >
                {category.name}
              </motion.h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                {category.skills.map((skill, i) => {
                  const Icon = iconMap[skill.icon] ?? Box;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{
                        duration: 0.5,
                        delay: (catIdx * 0.05 + i * 0.06),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -4 }}
                      className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-bg-secondary/50 border border-ink/5 hover:border-accent/30 hover:bg-bg-secondary transition-all duration-300 cursor-default"
                    >
                      <div className="relative">
                        <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative p-3 rounded-2xl bg-bg text-ink group-hover:text-accent transition-colors duration-300">
                          <Icon size={26} strokeWidth={1.6} />
                        </div>
                      </div>
                      <span className="text-xs font-medium text-muted group-hover:text-ink transition-colors duration-300 text-center">
                        {skill.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
