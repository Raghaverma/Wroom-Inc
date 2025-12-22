"use client"

import { motion } from "framer-motion"

const services = [
  {
    title: "Excavation",
    description: "Precision digging for foundations, pools, and commercial developments using laser-guided tech.",
    image: "/precise-excavation-work-high-end.jpg",
  },
  {
    title: "Fine Grading",
    description: "Architectural leveling and drainage solutions that ensure perfect site preparation.",
    image: "/site-grading-construction-london-ontario.jpg",
  },
  {
    title: "Trenching",
    description: "Specialized utility trenching with surgical precision for electrical, water, and septic.",
    image: "/construction-trenching-modern-equipment.jpg",
  },
  {
    title: "Custom Interlock",
    description: "High-end driveways and patios designed to complement architectural excellence.",
    image: "/modern-interlock-driveway-luxury-home.jpg",
  },
]

export function ServiceGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          viewport={{ once: true }}
          className="group relative h-[500px] overflow-hidden bg-muted"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale"
            style={{ backgroundImage: `url('${service.image}')` }}
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
          <div className="absolute bottom-0 p-8 w-full backdrop-blur-sm bg-background/20">
            <h3 className="text-2xl mb-2 font-serif">{service.title}</h3>
            <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
              {service.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
