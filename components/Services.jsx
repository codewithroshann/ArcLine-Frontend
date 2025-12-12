"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const sectionRef = useRef(null)

  const services = [
    {
      icon: "🚀",
      title: "Software Development",
      description: "Custom software solutions tailored to your business needs with cutting-edge technology",
    },
    {
      icon: "🌐",
      title: "Web Development",
      description: "Modern, responsive websites and web applications that engage and convert users",
    },
    {
      icon: "📱",
      title: "App Development",
      description: "Native and cross-platform mobile applications built for performance",
    },
    {
      icon: "📊",
      title: "Digital Marketing",
      description: "Data-driven digital marketing strategies that boost your online presence",
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description: "Secure cloud infrastructure and migration services for scalable growth",
    },
    {
      icon: "🔐",
      title: "IT Consulting",
      description: "Strategic IT guidance and optimization to maximize your tech investments",
    },
  ]

  useEffect(() => {
    const serviceCards = sectionRef.current?.querySelectorAll(".service-card")

    serviceCards?.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 60,
          rotationX: 10,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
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

      // Hover animation
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -15,
          boxShadow: "0 20px 60px rgba(59, 130, 246, 0.3)",
          duration: 0.3,
          ease: "power2.out",
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          duration: 0.3,
          ease: "power2.out",
        })
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive technology solutions designed to propel your business forward
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card p-8 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 hover:border-blue-300 transition-all duration-300 group perspective cursor-pointer"
            >
              <div className="text-5xl mb-4 group-hover:scale-125 group-hover:-rotate-12 transition-transform duration-300 inline-block">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>

              <div className="mt-4 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
