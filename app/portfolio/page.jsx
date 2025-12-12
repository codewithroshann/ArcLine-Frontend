"use client"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "Full-stack e-commerce solution with payment integration and inventory management",
      image: "/ecommerce-dashboard.png",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
    },
    {
      id: 2,
      title: "Fitness Tracking App",
      category: "App Development",
      description: "Cross-platform mobile app for fitness tracking with real-time analytics",
      image: "/fitness-tracking-app.png",
      tags: ["React Native", "Firebase", "Health Kit"],
    },
    {
      id: 3,
      title: "Analytics Dashboard",
      category: "Software Development",
      description: "Real-time analytics dashboard for data visualization and business intelligence",
      image: "/analytics-dashboard-ui.jpg",
      tags: ["Vue.js", "D3.js", "PostgreSQL"],
    },
    {
      id: 4,
      title: "Cloud Migration",
      category: "Cloud Solutions",
      description: "Enterprise cloud migration with zero downtime and comprehensive security",
      image: "/placeholder.jpg",
      tags: ["AWS", "Docker", "Kubernetes"],
    },
    {
      id: 5,
      title: "Marketing Platform",
      category: "Marketing Solutions",
      description: "Integrated marketing automation platform with AI-powered insights",
      image: "/placeholder.jpg",
      tags: ["Python", "Machine Learning", "React"],
    },
    {
      id: 6,
      title: "IT Infrastructure",
      category: "IT Consulting",
      description: "Comprehensive IT infrastructure upgrade and optimization",
      image: "/placeholder.jpg",
      tags: ["Network", "Security", "Infrastructure"],
    },
  ]

  return (
    <main className="bg-background">
      <Header />
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Portfolio</h1>
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
              Showcase of our successful projects and client success stories
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden relative">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = "/placeholder.jpg"
                      }}
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                    <p className="text-foreground/60 mb-4 text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 bg-muted text-foreground/60 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Interested in a Project?</h2>
            <p className="text-xl text-foreground/60 mb-8">Let's discuss how we can help your business succeed</p>
            <a
              href="/contact"
              className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Start Your Project
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
