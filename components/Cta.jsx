"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-0 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        </div>

        {/* CTA Content */}
        <div className="relative z-10 text-center py-16 px-8 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Ready to Transform Your Ideas?
          </h2>
          <p className="text-xl text-foreground/60 mb-8 max-w-2xl mx-auto">
            Let's work together to bring your vision to life. Contact us today
            and start your digital transformation journey.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
           <Link
            href="/contact"
            className="hidden md:inline-flex px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg text-primary-foreground  font-semibold hover:shadow-xl hover:shadow-purple-500/50 transition-colors   active:scale-95"
          >
Get In Touch          </Link>
            <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
