'use client'

import { motion } from 'framer-motion'
import { projects } from '@/lib/data'

export default function Projects() {
  const [project] = projects

  return (
    <section
      id="projects"
      className="py-14 md:py-16 px-6 bg-cream scroll-mt-8 md:scroll-mt-10"
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="font-serif text-4xl md:text-5xl font-bold text-charcoal mb-4"
        >
          Selected Work
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-lg text-stone leading-relaxed mb-12"
        >
          A recent project outside my day job.
        </motion.p>

        {project && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: '-100px' }}
            className="grid gap-8 lg:grid-cols-[1.25fr,0.85fr] rounded-[2rem] border border-silver/60 bg-light-accent/80 p-6 md:p-10"
          >
            <div>
              <h3 className="text-3xl md:text-4xl font-semibold text-charcoal mb-2">
                {project.name}
              </h3>

              {project.subtitle && (
                <p className="text-lg font-medium text-coffee mb-4">
                  {project.subtitle}
                  <span className="font-normal text-stone"> · {project.year}</span>
                </p>
              )}

              <p className="text-lg text-stone leading-relaxed mb-5">
                {project.description}
              </p>

              <p className="text-charcoal leading-relaxed mb-6">
                {project.role}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block bg-cream text-charcoal text-xs font-medium px-3 py-1 rounded-full border border-silver/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {'demoUrl' in project && project.demoUrl && (
                <a
                  href={project.demoUrl as string}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-coffee px-5 py-2.5 text-sm font-semibold text-cream hover:bg-coffee-dark transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  Watch demo
                </a>
              )}
            </div>

            <div className="rounded-[1.5rem] bg-cream/80 p-5 md:p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-stone mb-4">
                Highlights
              </p>
              <ul className="space-y-4">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-charcoal leading-relaxed"
                  >
                    <span className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        )}
      </div>
    </section>
  )
}
