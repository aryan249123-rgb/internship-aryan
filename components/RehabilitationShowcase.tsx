"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Armchair, Accessibility, Activity, Watch, Move3d, HeartPulse } from "lucide-react"
import SectionTitle from "@/components/SectionTitle"

const devices = [
  {
    icon: Armchair,
    title: "Smart Prosthetics",
    description: "Myoelectric limbs with intuitive control and sensory feedback for natural movement.",
  },
  {
    icon: Accessibility,
    title: "Robotic Exoskeletons",
    description: "Powered suits that restore walking ability and reduce caregiver strain.",
  },
  {
    icon: Activity,
    title: "Therapy Robots",
    description: "Guided rehabilitation systems for consistent, measurable recovery progress.",
  },
  {
    icon: Watch,
    title: "Wearable Devices",
    description: "Continuous monitoring and adaptive support throughout daily activities.",
  },
  {
    icon: Move3d,
    title: "Motion Recovery",
    description: "AI-driven therapy protocols personalized to each patient's recovery trajectory.",
  },
  {
    icon: HeartPulse,
    title: "Patient Assistance",
    description: "Compassionate robotic support for mobility, transfer, and daily living tasks.",
  },
]

export default function RehabilitationShowcase() {
  return (
    <section id="rehabilitation" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Rehabilitation"
          title="Technology that restores independence"
          description="Every device we create is designed with clinicians, tested with patients, and refined through real-world recovery journeys."
        />

        {/* Simple grid — no cards, just clean rows */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {devices.map((device, index) => (
            <motion.div
              key={device.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-lg bg-[#FDF3E7] flex items-center justify-center shrink-0">
                <device.icon className="w-5 h-5 text-[#FB7185]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#2B2B2B] mb-1">
                  {device.title}
                </h3>
                <p className="text-sm text-[#5B5B5B] leading-relaxed">
                  {device.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mt-20 bg-[#FDF3E7] rounded-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#FB7185] mb-2">
                Featured innovation
              </p>
              <h3 className="text-2xl font-semibold text-[#2B2B2B] mb-4">
                NeuroAdaptive Control System
              </h3>
              <p className="text-[#5B5B5B] leading-relaxed mb-6">
                Our proprietary machine learning algorithms interpret muscle
                signals and movement intent, adapting in real-time to each
                user&apos;s unique physiology and recovery stage.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-white text-xs font-medium text-[#7C5C46] border border-[#EADBC8]">
                  FDA Cleared
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-xs font-medium text-[#7C5C46] border border-[#EADBC8]">
                  CE Marked
                </span>
                <span className="px-3 py-1 rounded-full bg-white text-xs font-medium text-[#7C5C46] border border-[#EADBC8]">
                  Clinically Proven
                </span>
              </div>
            </div>
            <div className="relative bg-white min-h-[240px] lg:min-h-full">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                alt="Rehabilitation device in clinical setting"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
