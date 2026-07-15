import Navbar from "@/components/Navbar"
import Hero from "@/components/Hero"
import About from "@/components/About"
import RoboticsShowcase from "@/components/RoboticsShowcase"
import RehabilitationShowcase from "@/components/RehabilitationShowcase"
import Technologies from "@/components/Technologies"
import ProductHighlights from "@/components/ProductHighlights"
import SuccessMetrics from "@/components/SuccessMetrics"
import Process from "@/components/Process"
import Gallery from "@/components/Gallery"
import FAQ from "@/components/FAQ"
import CTA from "@/components/CTA"
import Footer from "@/components/Footer"
import BackgroundPatterns from "@/components/BackgroundPatterns"

export default function Home() {
  return (
    <>
      <BackgroundPatterns />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <RoboticsShowcase />
        <RehabilitationShowcase />
        <Technologies />
        <ProductHighlights />
        <SuccessMetrics />
        <Process />
        <Gallery />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
