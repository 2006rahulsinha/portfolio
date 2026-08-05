import { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/content';
import { SectionHeading } from './ui';

// Renders the real, live site shrunk to card size (rather than a static
// screenshot) by rendering it oversized in an iframe and scaling it down —
// so the card always reflects whatever's actually deployed.
function LivePreview({ url, title }: { url: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const scale = 0.35;

  return (
    <div className="absolute inset-0 overflow-hidden bg-bg-secondary transition-transform duration-700 group-hover:scale-105">
      <div
        className={`h-full w-full bg-bg-secondary transition-opacity duration-700 ${loaded ? 'opacity-0' : 'opacity-100'}`}
      />
      <iframe
        src={url}
        title={`${title} live preview`}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        sandbox="allow-scripts"
        onLoad={() => setLoaded(true)}
        style={{
          width: `${100 / scale}%`,
          height: `${100 / scale}%`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className={`absolute -top-0 left-0 border-0 pointer-events-none transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-30 px-6 bg-bg-secondary/40">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="02" title="Selected Work" />

        <div className="mt-16 space-y-12">
          {projects.map((project, i) => (
            <motion.a
              key={project.title}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group block relative overflow-hidden rounded-3xl bg-bg border border-ink/8 hover:border-ink/15 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className={`relative overflow-hidden ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                  <div className="relative aspect-[16/10] md:aspect-auto md:h-full overflow-hidden">
                    {project.liveUrl ? (
                      <LivePreview url={project.liveUrl} title={project.title} />
                    ) : (
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-ink tracking-tight">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {/* GitHub link */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-full bg-ink/5 hover:bg-ink hover:text-bg text-ink transition-all duration-300"
                        aria-label={`${project.title} GitHub repository`}
                      >
                        <Github size={18} />
                      </a>
                      {/* Live link arrow */}
                      <span className="p-2 rounded-full bg-ink/5 group-hover:bg-accent group-hover:text-bg text-ink transition-all duration-300">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>

                  <p className="text-muted leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Writeup */}
                  <p className="text-sm text-muted/80 leading-relaxed mb-5 italic border-l-2 border-accent/30 pl-4">
                    {project.writeup}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-bg-secondary text-muted border border-ink/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
