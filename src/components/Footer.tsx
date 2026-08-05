import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { socials, profile } from '../data/content';

export default function Footer() {
  return (
    <footer id="contact" className="relative py-30 px-6 bg-ink text-bg overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-sm font-semibold tracking-widest uppercase text-accent mb-6"
        >
          Get in touch
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-section font-black mb-6"
        >
          Let's build something.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-bg/60 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </motion.p>

        {/* Contact links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href={`mailto:${socials.email}`}
            className="group flex items-center gap-3 rounded-full bg-bg/10 hover:bg-accent px-7 py-3.5 text-sm font-semibold transition-all duration-300"
          >
            <Mail size={16} />
            {socials.email}
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-bg/10 hover:bg-accent px-7 py-3.5 text-sm font-semibold transition-all duration-300"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-bg/10 hover:bg-accent px-7 py-3.5 text-sm font-semibold transition-all duration-300"
          >
            <Linkedin size={16} />
            LinkedIn
          </a>
        </motion.div>

        {/* Divider + bottom bar */}
        <div className="border-t border-bg/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="#hero"
            className="group flex items-center gap-2 text-sm text-bg/40 hover:text-bg transition-colors duration-300"
          >
            Back to top
            <span className="p-1.5 rounded-full bg-bg/10 group-hover:bg-accent transition-all duration-300">
              <ArrowUp size={14} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
