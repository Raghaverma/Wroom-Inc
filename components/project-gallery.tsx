"use client"

import { motion } from "framer-motion"

export function ProjectGallery() {
  return (
    <section id="projects" className="py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl mb-12 border-l-4 border-primary pl-6 uppercase tracking-widest font-sans font-bold">
          Masterpieces
        </h2>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-[1000px] md:h-[800px]">
          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 md:row-span-1 bg-muted overflow-hidden relative"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 hover:grayscale-0"
              style={{ backgroundImage: `url('/luxury-estate-excavation-london-ontario.jpg')` }}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 md:row-span-2 bg-muted overflow-hidden relative"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 hover:grayscale-0"
              style={{ backgroundImage: `url('/modern-architecture-foundation-grading.jpg')` }}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 md:row-span-1 bg-muted overflow-hidden relative"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 hover:grayscale-0"
              style={{ backgroundImage: `url('/commercial-site-transformation-excavation.jpg')` }}
            />
          </motion.div>

          <motion.div
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 md:row-span-1 bg-muted overflow-hidden relative"
          >
            <div
              className="absolute inset-0 bg-cover bg-center grayscale transition-all duration-700 hover:grayscale-0"
              style={{ backgroundImage: `url('/high-end-paving-interlock-patios.jpg')` }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
