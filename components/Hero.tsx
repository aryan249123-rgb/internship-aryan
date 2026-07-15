"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Play, Bot, HeartHandshake } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FDF3E7] text-sm text-[#7C5C46] mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#6B8E5A]" />
              Research partnerships open
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#2B2B2B] leading-[1.08]"
            >
              Engineering technology that{" "}
              <span className="text-[#F97316]">moves</span> humanity forward
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-[#5B5B5B] leading-relaxed max-w-lg"
            >
              We build humanoid robots that work alongside people and
              rehabilitation devices that restore independence. Two disciplines,
              one purpose.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Button size="lg" asChild>
                <Link href="#robotics">
                  Explore our work
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="ghost" asChild>
                <Link href="/not-found">
                  <Play className="w-4 h-4" />
                  Watch story
                </Link>
              </Button>
            </motion.div>

            {/* Domain tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 flex flex-wrap gap-6"
            >
              <div className="flex items-center gap-2 text-sm text-[#5B5B5B]">
                <Bot className="w-4 h-4 text-[#F97316]" />
                Humanoid Robotics
              </div>
              <div className="flex items-center gap-2 text-sm text-[#5B5B5B]">
                <HeartHandshake className="w-4 h-4 text-[#FB7185]" />
                Rehabilitation
              </div>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#FDF3E7] aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
                alt="Humanoid robot in a modern research lab"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Subtle stat overlay */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-[#EADBC8]"
            >
              <div className="flex justify-between text-sm">
                <div>
                  <p className="font-semibold text-[#2B2B2B]">52 DOF</p>
                  <p className="text-[#5B5B5B]">Humanoid platform</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-[#2B2B2B]">FDA Cleared</p>
                  <p className="text-[#5B5B5B]">Rehab devices</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
