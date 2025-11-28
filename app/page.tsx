import { Hero } from "@/components/Hero"
import { Features } from "@/components/Features"
import { ProductHighlights } from "@/components/ProductHighlights"
import { Pricing } from "@/components/Pricing"
import { Footer } from "@/components/Footer"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ProductHighlights />
      <Pricing />
      <Footer />
    </>
  )
}
