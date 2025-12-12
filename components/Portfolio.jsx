"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Portfolio() {
  const sectionRef = useRef(null)

  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "/ecommerce-dashboard.png",
      description: "Modern e-commerce solution with real-time inventory management",
    },
    {
      title: "Fitness Tracking App",
      category: "App Development",
      image: "/fitness-tracking-app.png",
      description: "Cross-platform mobile app for fitness tracking and wellness",
    },
    {
      title: "Analytics Dashboard",
      category: "Software Development",
      image: "/analytics-dashboard-ui.jpg",
      description: "Real-time analytics and reporting platform for data insights",
    },
  ]

  useEffect(() => {
    const projectCards = sectionRef.current?.querySelectorAll(".project-card")

    projectCards?.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 80,
          scale: 0.9,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: index * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
            end: "top 25%",
            scrub: 0.5,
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
    <section
      ref={sectionRef}
      id="portfolio"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">Recent Projects</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">Showcasing our latest work and success stories</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card group rounded-xl overflow-hidden border border-blue-100 bg-white transition-all duration-300 hover:shadow-2xl hover:border-purple-300 cursor-pointer"
            >
              <div className="relative overflow-hidden bg-slate-200 h-64 perspective">
                <img
                  src={project.image || "/placeholder.svg?height=300&width=400"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-500 filter group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <p className="text-blue-600 text-sm font-semibold mb-2 uppercase tracking-wide">{project.category}</p>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
