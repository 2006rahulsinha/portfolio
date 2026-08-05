import { motion } from 'framer-motion';
import { profile } from '../data/content';
import { SectionHeading } from './ui';

// The same easing the hero and section headings animate on, so entrances
// across the page read as one motion system rather than per-section defaults.
const EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, margin: '-80px' } as const;

export default function About() {
  return (
    <section id="about" className="relative py-30 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="01" title="About Me" />

        <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start mt-16">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.7, ease: EASE }}
            className="md:col-span-2"
          >
            {/* group, so the tilt reacts to hovering the photo itself and not
                just the 12px of accent card peeking out from behind it */}
            <div className="group relative">
              <div className="absolute -inset-3 bg-accent/10 rounded-3xl rotate-3 transition-transform duration-500 ease-smooth group-hover:rotate-1" />
              <img
                src={profile.photo}
                alt={profile.name}
                className="relative rounded-3xl w-full aspect-[4/5] object-cover shadow-xl"
              />
            </div>
          </motion.div>

          {/* Bio */}
          <div className="md:col-span-3 space-y-6">
            {profile.bio.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE }}
                className={`leading-relaxed ${i === 0 ? 'text-xl text-ink font-medium' : 'text-base text-muted'}`}
              >
                {paragraph}
              </motion.p>
            ))}

            {/* Fun facts */}
            <div className="pt-4 space-y-3">
              {profile.funFacts.map((fact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: EASE }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  <span className="text-sm text-muted italic">{fact}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
