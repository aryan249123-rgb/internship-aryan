"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Bot, Accessibility } from "lucide-react"
import Link from "next/link"
import SectionTitle from "@/components/SectionTitle"

const products = [
  {
    icon: Bot,
    name: "AX-1 Humanoid",
    category: "Research Platform",
    description:
      "Our flagship humanoid robot designed for research institutions and advanced industrial applications. Features 52 degrees of freedom, whole-body torque control, and our proprietary Harmony AI stack.",
    specs: ["52 DOF", "8hr runtime", "Force limited"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
    imagePosition: "right" as const,
  },
  {
    icon: Accessibility,
    name: "ReStore Exo",
    category: "Clinical Rehabilitation",
    description:
      "A lightweight robotic exoskeleton for gait rehabilitation and mobility assistance. Adapts to patient progress in real-time, providing just the right amount of support at every stage of recovery.",
    specs: ["Adaptive AI", "12hr runtime", "FDA cleared"],
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    imagePosition: "left" as const,
  },
]

export default function ProductHighlights() {
  return (
    <section className="py-24 lg:py-32 bg-[#FDF3E7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Products"
          title="Engineered for excellence"
          description="Two flagship platforms, one shared commitment to human-centered design."
        />

        <div className="mt-16 space-y-20">
          {products.map((product) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                product.imagePosition === "left" ? "lg:[direction:rtl]" : ""
              }`}
            >
              {/* Image */}
              <div className="lg:[direction:ltr]">
                <div className="relative rounded-2xl overflow-hidden bg-white aspect-[4/3]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="lg:[direction:ltr]">
                <p className="text-sm font-medium text-[#F97316] mb-2">
                  {product.category}
                </p>
                <h3 className="text-2xl lg:text-3xl font-semibold text-[#2B2B2B] mb-4">
                  {product.name}
                </h3>
                <p className="text-[#5B5B5B] leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {product.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 rounded-full bg-white text-xs font-medium text-[#7C5C46] border border-[#EADBC8]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <Link
                  href="/not-found"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F97316] hover:gap-3 transition-all"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
