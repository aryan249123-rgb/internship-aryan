"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import SectionTitle from "@/components/SectionTitle"

const faqs = [
  {
    question: "What industries do your humanoid robots serve?",
    answer:
      "Our humanoid platforms are deployed in manufacturing, logistics, healthcare facilities, and research institutions. They excel at tasks requiring human-like dexterity, mobility in human-designed spaces, and safe collaboration with people.",
  },
  {
    question: "Are your rehabilitation devices covered by insurance?",
    answer:
      "Many of our rehabilitation devices have received FDA clearance and CE marking, making them eligible for insurance reimbursement in many regions. We work directly with healthcare providers and insurance companies to maximize accessibility for patients.",
  },
  {
    question: "How do you ensure safety in human-robot collaboration?",
    answer:
      "Safety is foundational to our design philosophy. Our robots feature force-limited actuators, comprehensive sensor fusion for environmental awareness, predictive intent modeling, and multiple redundant safety systems. All products undergo rigorous third-party safety certification.",
  },
  {
    question: "Can your rehabilitation devices be customized for individual patients?",
    answer:
      "Absolutely. Our NeuroAdaptive Control System learns and adapts to each user's unique physiology, movement patterns, and recovery progress. Devices are fitted and calibrated by certified clinicians, with ongoing remote monitoring and adjustment.",
  },
  {
    question: "What kind of support do you provide after deployment?",
    answer:
      "We offer comprehensive support including on-site training, 24/7 technical assistance, preventive maintenance programs, and regular software updates. Our customer success team works closely with every client to ensure optimal outcomes.",
  },
  {
    question: "How can research institutions collaborate with Axiom?",
    answer:
      "We actively partner with universities and research labs through our Academic Partnership Program. This includes access to our research platforms, joint grant applications, and opportunities for graduate student internships and postdoctoral research.",
  },
]

export default function FAQ() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <SectionTitle
          eyebrow="FAQ"
          title="Questions, Answered"
          description="Everything you need to know about our products, research, and partnerships."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg font-semibold text-[#2B2B2B] hover:text-[#F97316] transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#5B5B5B] text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
