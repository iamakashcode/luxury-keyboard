'use client';

import { motion } from 'framer-motion';
import { useSectionScroll } from '@/hooks/useSectionScroll';
import { MATERIALS } from '@/lib/constants';
import TextReveal from '@/components/ui/TextReveal';

export default function Materials({ index }) {
  const ref = useSectionScroll('materials', index);

  return (
    <section id="materials" ref={ref} className="relative min-h-[120vh] py-28">
      <div className="container-x">
        <div className="max-w-xl">
          <p className="eyebrow mb-4">05 — Materials</p>
          <TextReveal
            as="h2"
            text="Premium where it counts. Everywhere."
            className="headline-clamp text-gradient"
          />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-mist">
            No plastic shortcuts. Every surface you touch — and every layer you
            don&apos;t — is engineered from materials chosen for feel, acoustics,
            and longevity.
          </p>
        </div>

        <div className="mt-16 grid max-w-2xl grid-cols-1 gap-4">
          {MATERIALS.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex items-center gap-6"
              data-cursor
            >
              <div className="glass flex-1 rounded-2xl p-6 transition-colors duration-300 group-hover:border-accent/40">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-medium text-white">{m.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    {m.tag}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mist">{m.text}</p>
              </div>

              {/* animated connection line to the (right-hand) WebGL keyboard */}
              <div className="hidden items-center lg:flex">
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.25 + i * 0.08 }}
                  className="block h-px w-24 origin-left bg-gradient-to-r from-accent/70 to-transparent"
                />
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(0,229,255,0.7)]" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
