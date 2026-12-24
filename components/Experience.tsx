'use client'

import { motion } from 'framer-motion'
import { experience } from '@/lib/data'

export default function Experience() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="experience"
      className="py-14 md:py-16 px-6 scroll-mt-8 md:scroll-mt-10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4"
        >
          Experience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-100px' }}
          className="max-w-[45rem] text-lg text-stone leading-relaxed mb-12"
        >
          I build systems with a backend and infrastructure bias, with most of
          my recent work focused on reliability, internal tooling, and
          operational clarity at scale.
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="space-y-12"
        >
          {experience.map((job) => (
            <motion.div
              key={job.id}
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold text-charcoal">
                {job.role}
              </h3>
              <p className="mt-1 mb-4 font-medium text-coffee">
                {job.company}
                <span className="whitespace-nowrap font-normal tabular-nums text-stone">
                  {' · '}
                  {job.dates}
                </span>
              </p>
              <ul className="max-w-[45rem] space-y-3 mb-5">
                {job.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-base text-stone leading-relaxed"
                  >
                    <span className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {'skills' in job && job.skills && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {(job.skills as string[]).map((skill) => (
                    <span
                      key={skill}
                      className="inline-block bg-light-accent text-charcoal text-xs font-medium px-3 py-1 rounded-full border border-silver/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
