"use client"

import { motion } from "framer-motion"

const steps = [
  {
    title: "Site Assessment",
    description: "Detailed analysis of soil conditions, drainage, and architectural requirements.",
  },
  {
    title: "Digital Planning",
    description: "3D modeling and laser-precision mapping of every cut and grade.",
  },
  {
    title: "Strategic Execution",
    description: "Highly skilled operators deploying modern machinery with surgical accuracy.",
  },
  {
    title: "Masterful Completion",
    description: "Final site polish and quality check to ensure lasting structural integrity.",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-secondary/20 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl mb-20 border-l-4 border-primary pl-6 uppercase tracking-widest font-sans font-bold">
          The Process
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full h-px bg-border" />
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl mb-8 relative z-10">
                0{i + 1}
              </div>
              <h3 className="text-xl mb-4 uppercase tracking-wider font-sans font-semibold">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed italic">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
