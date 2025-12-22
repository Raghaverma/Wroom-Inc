"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center grayscale contrast-125"
        style={{ backgroundImage: `url('/luxury-excavator-construction-site-atmospheric.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/40 to-background" />

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="uppercase tracking-[0.3em] text-primary text-sm mb-6 font-bold"
        >
          Established Excellence
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-serif mb-8 leading-[1.1]"
        >
          Precision in <br />
          <span className="italic">Every Layer.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-foreground text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          The premier partner for excavation, grading, and site transformation in London, Ontario. Built on a foundation
          of architectural accuracy.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            size="lg"
            className="px-10 py-8 text-lg uppercase tracking-widest hover:scale-105 transition-transform"
          >
            Request a Consultation
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
