"use client"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Services from "@/components/Services"
import WhyChooseUs from "@/components/WhyChooseUs"
import Portfolio from "@/components/Portfolio"
import CTA from "@/components/Cta"
import Footer from "@/components/Footer"


export default function Home() {
  return (
    <main className="bg-background">
      <Header />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <CTA />
      <Footer />
    </main>
  )
}
