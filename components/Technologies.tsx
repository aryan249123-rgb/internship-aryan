"use client"

import { motion } from "framer-motion"
import { Brain, Camera, Cpu, Stethoscope, Radio, Gamepad2 } from "lucide-react"
import SectionTitle from "@/components/SectionTitle"

const technologies = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description: "Deep learning models for perception, decision-making, and natural interaction.",
  },
  {
    icon: Camera,
    title: "Machine Vision",
    description: "High-resolution 3D sensing and real-time environmental understanding.",
  },
  {
    icon: Cpu,
    title: "Embedded Systems",
    description: "Custom silicon and firmware optimized for low-latency robotic control.",
  },
  {
    icon: Stethoscope,
    title: "Medical Engineering",
    description: "Biocompatible materials and clinical-grade safety systems.",
  },
  {
    icon: Radio,
    title: "Sensor Fusion",
    description: "Multi-modal data integration from IMUs, force sensors, and cameras.",
  },
  {
    icon: Gamepad2,
    title: "Robotics Control",
    description: "Advanced algorithms for stable, graceful, and efficient movement.",
  },
]

export default function Technologies() {
  return (
    <section id="technology" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Technology"
          title="Built on deep technical expertise"
          description="Six interconnected disciplines that power everything we create."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FDF3E7] flex items-center justify-center shrink-0">
                <tech.icon className="w-5 h-5 text-[#F97316]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2B2B2B] mb-1">
                  {tech.title}
                </h3>
                <p className="text-sm text-[#5B5B5B] leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
