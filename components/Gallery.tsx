"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import SectionTitle from "@/components/SectionTitle"

const galleryItems = [
  {
    title: "Humanoid Research",
    category: "Robotics Lab",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80",
  },
  {
    title: "Clinical Trials",
    category: "Rehabilitation",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
  },
  {
    title: "Materials Science",
    category: "R&D",
    image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=600&q=80",
  },
  {
    title: "Engineering Team",
    category: "Our People",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80",
  },
  {
    title: "Innovation Center",
    category: "Facilities",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
  },
  {
    title: "Patient Care",
    category: "Impact",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
  },
]

export default function Gallery() {
  return (
    <section className="py-24 lg:py-32 bg-[#FDF3E7]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="Gallery"
          title="Inside Axiom"
          description="A glimpse into our labs, our people, and the lives we touch."
        />

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="group relative rounded-xl overflow-hidden bg-white aspect-square"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-sm font-medium text-white">{item.title}</p>
                <p className="text-xs text-white/80">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
