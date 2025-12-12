"use client"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: "Software Development",
      description:
        "Custom software solutions built with cutting-edge technology and best practices for scalability and performance.",
      details:
        "We create robust, scalable software solutions tailored to your business requirements. From desktop applications to enterprise systems, we leverage modern technologies and agile methodologies to deliver excellence.",
      icon: "🚀",
    },
    {
      id: 2,
      title: "Web Development",
      description: "Modern, responsive websites and web applications that engage users and drive business growth.",
      details:
        "We build stunning, high-performance web applications using the latest frameworks and technologies. Our focus is on creating user-centric designs with seamless functionality and exceptional performance.",
      icon: "🌐",
    },
    {
      id: 3,
      title: "App Development",
      description:
        "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android.",
      details:
        "Our team develops intuitive mobile applications for iOS and Android platforms. We combine beautiful design with powerful functionality to create apps that users love.",
      icon: "📱",
    },
    {
      id: 4,
      title: "Marketing Solutions",
      description:
        "Data-driven digital marketing strategies to boost your online presence and reach your target audience.",
      details:
        "We develop comprehensive digital marketing strategies including SEO, social media marketing, content creation, and paid advertising to maximize your online visibility.",
      icon: "📊",
    },
    {
      id: 5,
      title: "Cloud Solutions",
      description: "Secure cloud infrastructure and migration services to modernize your IT operations.",
      details:
        "We provide cloud infrastructure setup, migration services, and management using leading cloud platforms to ensure scalability, security, and cost-efficiency.",
      icon: "☁️",
    },
    {
      id: 6,
      title: "IT Consulting",
      description: "Strategic IT guidance to optimize your technology stack and maximize ROI on digital investments.",
      details:
        "Our consultants provide strategic guidance on technology adoption, digital transformation, system optimization, and IT governance to align technology with business goals.",
      icon: "🔐",
    },
  ]

  return (
    <main className="bg-background">
      <Header />
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">Our Services</h1>
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
              Comprehensive technology solutions designed to propel your business forward
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="p-8 bg-card rounded-xl border border-border hover:border-primary/50 transition-all hover:shadow-lg"
                >
                  <div className="text-5xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-foreground/60 mb-4 leading-relaxed">{service.description}</p>
                  <p className="text-foreground/70 leading-relaxed">{service.details}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-foreground/60 mb-8">Let's discuss which services best fit your needs</p>
            <a
              href="/contact"
              className="inline-flex px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Contact Us Today
            </a>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
