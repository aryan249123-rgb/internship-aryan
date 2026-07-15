"use client"

import { motion } from "framer-motion"
import SectionTitle from "@/components/SectionTitle"

const values = [
  {
    title: "Mission",
    description:
      "To create robotic systems and rehabilitation technologies that restore dignity, independence, and joy to human movement.",
  },
  {
    title: "Vision",
    description:
      "A world where advanced robotics and compassionate care converge to eliminate physical limitations.",
  },
  {
    title: "Research",
    description:
      "Pioneering interdisciplinary research across biomechanics, AI, and materials science to push boundaries.",
  },
  {
    title: "Innovation",
    description:
      "Translating breakthrough discoveries into elegant, accessible products that serve real human needs.",
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="About"
          title="Where engineering meets empathy"
          description="Founded by roboticists and clinicians, we bridge the gap between cutting-edge technology and human-centered care."
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Editorial content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <p className="text-xl text-[#2B2B2B] leading-relaxed font-medium">
              We believe technology should feel like a natural extension of the
              human body — warm, intuitive, and deeply personal.
            </p>
            <p className="text-[#5B5B5B] leading-relaxed">
              Our team of engineers, therapists, and designers work side by side
              in our research labs, ensuring every algorithm and actuator serves
              a genuine human purpose. From factory floors to hospital rooms,
              our systems are designed to understand context, adapt to
              individual needs, and operate with quiet precision.
            </p>
            <p className="text-[#5B5B5B] leading-relaxed">
              What sets us apart is our dual focus: the same breakthroughs in
              actuator design and machine learning that power our humanoid
              robots also inform our rehabilitation devices, creating a
              virtuous cycle of innovation.
            </p>

            <div className="pt-4 flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-[#FDF3E7] border-2 border-white flex items-center justify-center"
                  >
                    <span className="text-xs font-medium text-[#7C5C46]">
                      {String.fromCharCode(64 + i)}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-[#5B5B5B]">
                <span className="font-medium text-[#2B2B2B]">100+ engineers</span>{" "}
                across 12 disciplines
              </p>
            </div>
          </motion.div>

          {/* Values — simple list, no cards */}
          <div className="space-y-0">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="py-6 border-b border-[#EADBC8] last:border-0"
              >
                <h3 className="text-lg font-semibold text-[#2B2B2B] mb-2">
                  {value.title}
                </h3>
                <p className="text-[#5B5B5B] leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
