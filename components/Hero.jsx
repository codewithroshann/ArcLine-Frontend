"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function Hero() {
  useEffect(() => {
    // Animate hero title on load
    gsap.fromTo(
      ".hero-title",
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      }
    );

    // Animate buttons with stagger
    gsap.fromTo(
      ".hero-button",
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out",
        delay: 0.5,
      }
    );

    // Floating animation for background elements
    gsap.to(".float-element", {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.3,
    });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>

      <div className="absolute top-20 right-10 w-72 h-72 bg-gradient-to-br from-blue-300/40 to-purple-300/30 rounded-full blur-3xl float-element"></div>
      <div
        className="absolute bottom-10 left-20 w-80 h-80 bg-gradient-to-tr from-purple-300/30 to-blue-300/20 rounded-full blur-3xl float-element"
        style={{ animationDelay: "0.3s" }}
      ></div>

      <div
        className="absolute top-32 left-20 w-32 h-32 opacity-20 float-element"
        style={{ animationDelay: "0.6s" }}
      >
        <div className="w-full h-full border-2 border-blue-400 transform -rotate-45"></div>
      </div>
      <div
        className="absolute bottom-32 right-16 w-24 h-24 opacity-20 float-element"
        style={{ animationDelay: "0.9s" }}
      >
        <div className="w-full h-full border-2 border-purple-400 transform rotate-45"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-block mb-6 hero-title">
            <span className="inline-flex  items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-200/90 to-purple-200/90 text-blue-800 rounded-full text-sm font-bold border border-blue-300/50 backdrop-blur">
              <span className="relative flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-75"></span>
                <span className="relative inline-flex size-3 rounded-full animate-spin bg-gradient-to-r from-blue-600 to-purple-600"></span>
              </span>
              Shaping Ideas Into Reality
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            <span className="hero-title block">Digital Solutions</span>
            <span className="hero-title text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 block">
              That Drive Growth
            </span>
          </h1>

          {/* Subheading */}
          <p className="hero-title text-lg text-slate-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            We craft innovative digital solutions that drive growth. From web
            and mobile apps to marketing strategies, ArcLine delivers excellence
            at every step.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="hero-button px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold shadow-lg shadow-blue-500/40 hover:shadow-xl hover:shadow-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:scale-105 active:scale-95">
              Start Your Project →
            </button>
            <button className="hero-button px-8 py-4 border-2 border-blue-300 text-blue-700 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 hover:border-blue-500 hover:-translate-y-1 hover:shadow-md">
              View Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
