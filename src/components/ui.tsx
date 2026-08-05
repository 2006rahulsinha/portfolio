import { motion } from 'framer-motion';

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center gap-4"
    >
      <span className="text-sm font-mono font-semibold text-accent">{index}</span>
      <span className="h-px w-12 bg-accent/40" />
      <h2 className="text-section font-black text-ink tracking-tight">{title}</h2>
    </motion.div>
  );
}
