"use client"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function AboutPage() {
  const values = [
    {
      title: "Innovation",
      description: "We stay ahead of technology trends to deliver cutting-edge solutions.",
    },
    {
      title: "Quality",
      description: "Excellence is our standard in every project we undertake.",
    },
    {
      title: "Collaboration",
      description: "We work closely with clients to understand and exceed expectations.",
    },
    {
      title: "Integrity",
      description: "Transparency and honesty guide all our business relationships.",
    },
  ]

  const team = [
    { name: "John Smith", role: "CEO & Founder", expertise: "Strategic Leadership" },
    { name: "Sarah Johnson", role: "CTO", expertise: "Software Architecture" },
    { name: "Michael Chen", role: "Lead Developer", expertise: "Full Stack Development" },
    { name: "Emma Williams", role: "Design Director", expertise: "UX/UI Design" },
  ]

  return (
    <main className="bg-background">
      <Header />
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">About ArcLine</h1>
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
              Transforming ideas into digital reality since 2010
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <p className="text-foreground/60 mb-4 leading-relaxed">
                  Founded in 2010, ArcLine began with a simple vision: to bridge the gap between business needs and
                  technological possibilities. What started as a small team of passionate developers has grown into a
                  full-service software agency.
                </p>
                <p className="text-foreground/60 mb-4 leading-relaxed">
                  Over the years, we've had the privilege of working with startups, mid-sized companies, and enterprises
                  across various industries. Each project has strengthened our expertise and commitment to excellence.
                </p>
                <p className="text-foreground/60 leading-relaxed">
                  Today, with over 50 team members and more than 200 completed projects, we remain dedicated to
                  delivering innovative solutions that drive business growth.
                </p>
              </div>
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl h-96 flex items-center justify-center">
                <div className="text-6xl opacity-50">📈</div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <div key={index} className="p-6 bg-background rounded-lg border border-border">
                  <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                  <p className="text-foreground/60">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Leadership Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="text-center p-6 bg-card rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl">👤</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold text-sm mb-2">{member.role}</p>
                  <p className="text-foreground/60 text-sm">{member.expertise}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <p className="text-foreground/60">Years in Business</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">50+</div>
              <p className="text-foreground/60">Team Members</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">200+</div>
              <p className="text-foreground/60">Projects Completed</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-foreground/60">Client Satisfaction</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
