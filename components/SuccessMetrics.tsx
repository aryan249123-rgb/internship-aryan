"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"

const metrics = [
  { value: 50, suffix: "+", label: "Research Projects" },
  { value: 100, suffix: "+", label: "Engineers" },
  { value: 25, suffix: "+", label: "Countries" },
  { value: 99, suffix: "%", label: "Customer Satisfaction" },
]

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number
  suffix: string
  inView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    const duration = 1500
    const steps = 40
    const increment = value / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      setCount(Math.min(Math.round(increment * step), value))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value])

  return (
    <span className="text-4xl md:text-5xl font-semibold text-[#2B2B2B]">
      {count}
      <span className="text-[#F97316]">{suffix}</span>
    </span>
  )
}

export default function SuccessMetrics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="text-center"
            >
              <AnimatedCounter
                value={metric.value}
                suffix={metric.suffix}
                inView={inView}
              />
              <p className="mt-2 text-sm text-[#5B5B5B]">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
