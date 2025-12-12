"use client"
import { useState } from "react"
import Header from "@/components/Header"
import Footer from "@/components/Footer"


export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", company: "", message: "" })
    alert("Thank you for your message! We'll get back to you soon.")
  }

  return (
    <main className="bg-background">
      <Header />
      <div className="pt-24">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6">Get In Touch</h1>
            <p className="text-xl text-foreground/60 max-w-3xl mx-auto">
              We'd love to hear from you. Let's discuss your next project
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <h2 className="text-2xl font-bold text-foreground mb-8">Contact Information</h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">Email</h3>
                    <p className="text-foreground/60">hello@arcline.com</p>
                    <p className="text-foreground/60">support@arcline.com</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">Phone</h3>
                    <p className="text-foreground/60">+1 (555) 123-4567</p>
                    <p className="text-foreground/60">+1 (555) 987-6543</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-2">Office</h3>
                    <p className="text-foreground/60">123 Tech Street</p>
                    <p className="text-foreground/60">San Francisco, CA 94105</p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-primary mb-3">Follow Us</h3>
                    <div className="flex gap-4">
                      <a href="#" className="text-primary hover:text-accent transition-colors font-semibold">
                        LinkedIn
                      </a>
                      <a href="#" className="text-primary hover:text-accent transition-colors font-semibold">
                        Twitter
                      </a>
                      <a href="#" className="text-primary hover:text-accent transition-colors font-semibold">
                        GitHub
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <form onSubmit={handleSubmit} className="p-8 bg-card rounded-xl border border-border">
                  <div className="space-y-6">
                    <div>
                      <label className="block text-foreground font-semibold mb-2">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block text-foreground font-semibold mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <label className="block text-foreground font-semibold mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Your company"
                      />
                    </div>

                    <div>
                      <label className="block text-foreground font-semibold mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
