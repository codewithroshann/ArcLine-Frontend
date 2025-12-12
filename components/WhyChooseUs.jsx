"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function WhyChooseUs() {
  const sectionRef = useRef(null)

  const reasons = [
    {
      icon: "👥",
      title: "Expert Team",
      description: "Highly skilled developers, designers, and strategists with years of industry experience.",
    },
    {
      icon: "✓",
      title: "Quality First",
      description: "We prioritize code quality, testing, and best practices in every project we deliver.",
    },
    {
      icon: "🎯",
      title: "Client Focused",
      description: "Your success is our success. We align our strategies with your business objectives.",
    },
    {
      icon: "⏱️",
      title: "Timely Delivery",
      description: "We respect deadlines and deliver projects on schedule without compromising quality.",
    },
    {
      icon: "🛡️",
      title: "Ongoing Support",
      description: "Our partnership extends beyond launch with continuous support and maintenance.",
    },
    {
      icon: "💡",
      title: "Innovation",
      description: "We stay ahead of technology trends to bring cutting-edge solutions to your projects.",
    },
  ]

  useEffect(() => {
    const reasonCards = sectionRef.current?.querySelectorAll(".reason-card")

    reasonCards?.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          rotationY: index % 2 === 0 ? -10 : 10,
        },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 20%",
            scrub: false,
            markers: false,
          },
        },
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="why-us" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Why Choose ArcLine?</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We bring expertise, dedication, and innovation to every project
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="reason-card p-8 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white hover:shadow-lg transition-all duration-300"
            >
              <div className="text-4xl mb-4">{reason.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{reason.title}</h3>
              <p className="text-slate-600 leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
