"use client"

import { motion } from "framer-motion"
import SectionTitle from "@/components/SectionTitle"

const steps = [
  {
    title: "Research",
    description: "Deep exploration of human needs, biomechanics, and emerging technologies.",
  },
  {
    title: "Prototype",
    description: "Rapid iteration of mechanical, electrical, and software systems.",
  },
  {
    title: "Testing",
    description: "Rigorous validation with real users in real environments.",
  },
  {
    title: "Deployment",
    description: "Careful rollout with comprehensive training and support.",
  },
  {
    title: "Improvement",
    description: "Ongoing refinement through data insights and user feedback.",
  },
]

export default function Process() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="How we work"
          title="A disciplined path to innovation"
          description="Five stages that transform ambitious ideas into reliable, life-changing products."
        />

        <div className="mt-16">
          {/* Desktop */}
          <div className="hidden lg:grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative text-center"
              >
                <div className="w-10 h-10 rounded-full bg-[#F97316] text-white flex items-center justify-center mx-auto mb-4 text-sm font-semibold">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-[#2B2B2B] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5B5B5B] leading-relaxed">
                  {step.description}
                </p>
                {index < steps.length - 1 && (
                  <div className="absolute top-5 left-full w-full h-px bg-[#EADBC8] -translate-x-4" aria-hidden="true" />
                )}
              </motion.div>
            ))}
          </div>

          {/* Mobile */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="flex gap-4"
              >
                <div className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0 text-sm font-semibold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-semibold text-[#2B2B2B] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#5B5B5B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
