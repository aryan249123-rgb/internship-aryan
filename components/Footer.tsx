"use client"

import Link from "next/link"
import { Bot, ArrowRight } from "lucide-react"

const navigation = {
  products: [
    { name: "AX-1 Humanoid", href: "/not-found" },
    { name: "ReStore Exo", href: "/not-found" },
    { name: "NeuroAdaptive", href: "/not-found" },
    { name: "Research Platform", href: "/not-found" },
  ],
  company: [
    { name: "About", href: "#about" },
    { name: "Careers", href: "/not-found" },
    { name: "News", href: "/not-found" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Documentation", href: "/not-found" },
    { name: "Research Papers", href: "/not-found" },
    { name: "Case Studies", href: "/not-found" },
    { name: "Support", href: "/not-found" },
  ],
}

const socialLinks = [
  { name: "X", href: "https://x.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
  { name: "GitHub", href: "https://github.com" },
  { name: "YouTube", href: "https://youtube.com" },
]

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#EADBC8]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#F97316] flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold text-[#2B2B2B]">Axiom</span>
            </Link>
            <p className="text-[#5B5B5B] leading-relaxed mb-6 max-w-sm">
              Engineering technology that moves humanity forward through
              humanoid robotics and rehabilitation devices.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#FDF3E7] flex items-center justify-center hover:bg-[#F97316] transition-colors group"
                  aria-label={social.name}
                >
                  <span className="text-sm font-semibold text-[#7C5C46] group-hover:text-white transition-colors">
                    {social.name[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-sm font-semibold text-[#2B2B2B] tracking-wider uppercase mb-4">
              Products
            </h3>
            <ul className="space-y-3">
              {navigation.products.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[#5B5B5B] hover:text-[#F97316] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-[#2B2B2B] tracking-wider uppercase mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[#5B5B5B] hover:text-[#F97316] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-[#2B2B2B] tracking-wider uppercase mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-[#5B5B5B] hover:text-[#F97316] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-semibold text-[#2B2B2B] tracking-wider uppercase mb-4">
              Stay Updated
            </h3>
            <p className="text-[#5B5B5B] text-sm mb-4">
              Subscribe to our newsletter for research updates and product news.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-4 py-2 rounded-full border border-[#EADBC8] bg-[#FFF9F3] text-sm text-[#2B2B2B] placeholder:text-[#5B5B5B]/60 focus:outline-none focus:ring-2 focus:ring-[#F97316] focus:border-transparent"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-full bg-[#F97316] flex items-center justify-center hover:bg-[#EA580C] transition-colors shrink-0"
                aria-label="Subscribe to newsletter"
              >
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[#EADBC8] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#5B5B5B]">
            &copy; {new Date().getFullYear()} Axiom Robotics. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/not-found" className="text-sm text-[#5B5B5B] hover:text-[#F97316] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/not-found" className="text-sm text-[#5B5B5B] hover:text-[#F97316] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
