import Link from "next/link"
import { Bot, ArrowLeft, Home, HeartHandshake } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FFF9F3] px-6">
      <div className="max-w-lg w-full text-center">
        {/* Cute illustration */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto rounded-full bg-[#FDF3E7] flex items-center justify-center">
            <Bot className="w-16 h-16 text-[#F97316]" />
          </div>
          <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-[#FB7185]/20 flex items-center justify-center animate-bounce">
            <HeartHandshake className="w-6 h-6 text-[#FB7185]" />
          </div>
        </div>

        {/* Error code */}
        <p className="text-sm font-semibold tracking-widest uppercase text-[#F97316] mb-4">
          Error 404
        </p>

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-semibold text-[#2B2B2B] mb-4">
          Oops! This page wandered off
        </h1>

        {/* Description */}
        <p className="text-lg text-[#5B5B5B] leading-relaxed mb-8">
          Even our best robots can&apos;t find this page. It might have been
          moved, deleted, or maybe it never existed. Let&apos;s get you back
          somewhere familiar.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">
              <Home className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/#about">
              <ArrowLeft className="w-4 h-4" />
              Learn About Us
            </Link>
          </Button>
        </div>

        {/* Fun fact */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-[#EADBC8]">
          <p className="text-sm text-[#7C5C46]">
            <span className="font-semibold">Fun fact:</span> Our humanoid robots
            can navigate complex warehouse environments, but even they get
            confused by broken links.
          </p>
        </div>
      </div>
    </main>
  )
}
