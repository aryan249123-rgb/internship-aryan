"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Bot, Eye, Factory, Navigation, BrainCircuit, Users } from "lucide-react"
import SectionTitle from "@/components/SectionTitle"

const capabilities = [
  {
    icon: BrainCircuit,
    title: "AI Interaction",
    description: "Natural language understanding and emotional intelligence for seamless human-robot communication.",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    description: "Real-time object recognition, depth perception, and scene understanding in dynamic environments.",
  },
  {
    icon: Factory,
    title: "Industrial Assistance",
    description: "Heavy lifting, precision assembly, and hazardous material handling alongside human workers.",
  },
  {
    icon: Navigation,
    title: "Navigation",
    description: "Autonomous path planning and obstacle avoidance in unstructured, human-centric spaces.",
  },
  {
    icon: Bot,
    title: "Learning Systems",
    description: "Continuous skill acquisition through imitation learning and reinforcement from human feedback.",
  },
  {
    icon: Users,
    title: "Human Collaboration",
    description: "Safe physical interaction with force-limited actuators and predictive intent modeling.",
  },
]

export default function RoboticsShowcase() {
  return (
    <section id="robotics" className="py-24 lg:py-32 bg-[#FDF3E7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&q=80"
                alt="AX-1 Humanoid robot in workshop setting"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute bottom-4 left-4 bg-white rounded-lg px-3 py-2 border border-[#EADBC8]">
              <p className="text-sm font-medium text-[#2B2B2B]">1.8m human-scale</p>
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <SectionTitle
              eyebrow="Humanoid Robotics"
              title="Machines that understand humans"
              description="Our humanoid platforms combine advanced AI with elegant mechanical design to work safely and intuitively alongside people."
              align="left"
            />

            <div className="mt-10 space-y-5">
              {capabilities.map((cap, index) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#EADBC8] flex items-center justify-center shrink-0">
                    <cap.icon className="w-5 h-5 text-[#F97316]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#2B2B2B] mb-1">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#5B5B5B] leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
