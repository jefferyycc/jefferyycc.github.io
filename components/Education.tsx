'use client'

import { motion } from 'framer-motion'
import { education } from '@/lib/data'

export default function Education() {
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
      id="education"
      className="py-14 md:py-16 px-6 scroll-mt-8 md:scroll-mt-10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-8"
        >
          Education
        </motion.h2>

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
          className="space-y-8"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold text-charcoal">
                {edu.degree}
              </h3>
              <p className="mt-1 font-medium text-coffee">{edu.institution}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
