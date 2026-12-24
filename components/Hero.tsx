'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <section
      id="hero"
      className="relative px-6 pt-24 pb-8 md:pt-40 md:pb-16"
    >
      <motion.div
        className="relative z-10 max-w-4xl mx-auto w-full flex flex-col gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* To change the portrait, replace public/avatar.png (square). */}
        <motion.img
          variants={itemVariants}
          src="/avatar.png"
          alt="Illustrated portrait of Jeffery Yu"
          width={640}
          height={640}
          className="h-28 w-28 shrink-0 rounded-full border border-silver/60 bg-white md:h-56 md:w-56 lg:h-72 lg:w-72"
        />

        <div>
          <motion.h1
            variants={itemVariants}
            className="font-serif text-6xl lg:text-8xl font-bold text-charcoal mb-8 tracking-tight"
          >
            Jeffery Yu
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-balance text-2xl md:text-3xl text-charcoal font-medium leading-tight mb-5"
          >
            Senior software engineer building infrastructure and
            developer platforms.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-pretty text-lg text-stone leading-relaxed mb-10"
          >
            9+ years across Oracle, Splunk, and HTC: automating fleet operations
            across 60+ sites, shipping backend APIs for a multi-tenant analytics
            cloud, and setting up AI-assisted{' '}
            <span className="whitespace-nowrap">on-call</span> workflows.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-start gap-3"
          >
            <a
              href="#experience"
              className="inline-flex items-center justify-center rounded-full bg-coffee border border-transparent px-7 py-3 text-sm font-semibold text-cream hover:bg-coffee-dark transition-colors w-full sm:w-auto sm:min-w-[160px]"
            >
              View experience
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-silver px-7 py-3 text-sm font-semibold text-charcoal hover:border-coffee hover:text-coffee transition-colors w-full sm:w-auto sm:min-w-[160px]"
            >
              Contact me
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
