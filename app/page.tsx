"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Footer from "@/components/footer"
import Link from "next/link"
import { 
  Wrench, 
  Disc, 
  Zap, 
  UserCheck, 
  Timer, 
  Shield, 
  ThumbsUp 
} from "lucide-react"
import React from "react"

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-white">
      <Navigation isScrolled={isScrolled} />
      
      {/* Hero Section */}
      <div className="my-16">
        <Hero />
      </div>

      {/* Featured Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
              Our Expertise
            </h2>
            <p className="mt-4 text-xl text-gray-600">Professional auto services you can trust</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Engine Diagnostics",
                description: "Advanced diagnostic tools to identify issues with precision",
                icon: <Wrench className="w-8 h-8" />,
              },
              {
                title: "Brake Service",
                description: "Expert brake repair and maintenance for your safety",
                icon: <Disc className="w-8 h-8" />,
              },
              {
                title: "Electrical Systems",
                description: "Complete electrical diagnostics and repair services",
                icon: <Zap className="w-8 h-8" />,
              },
            ].map((service, index) => (
              <div
                key={index}
                className="group bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform perspective-1000 hover:rotate-[2deg] hover:scale-105 hover:-translate-y-2"
              >
                <div className="p-3 rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 inline-block mb-4 transform transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-[2deg]">
                  {React.cloneElement(service.icon, { className: "w-8 h-8 text-white" })}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 transform transition-transform duration-300 group-hover:-rotate-[2deg]">{service.title}</h3>
                <p className="text-gray-600 mb-4 transform transition-transform duration-300 group-hover:-rotate-[2deg]">{service.description}</p>
                <Link
                  href="/services"
                  className="text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600 transform transition-transform duration-300 group-hover:-rotate-[2deg]"
                >
                  Learn more →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

         {/* About Us Section with Background */}
      <section className="relative min-h-screen py-24 overflow-hidden flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/8.jpg"
            alt="Auto service background"
            fill
            className="object-cover object-center"
            style={{ opacity: 0.3 }}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-block">
                <span className="px-4 py-2 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full text-sm font-semibold">
                  About Us
                </span>
              </div>
              <h2 className="text-5xl font-bold text-white mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Your Premier Auto Service Destination
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-8 animate-fade-in-up max-w-xl" style={{ animationDelay: "0.3s" }}>
                With years of experience and a commitment to excellence, Pro Auto has become the trusted choice for all your automotive needs. Our state-of-the-art facility and certified technicians ensure your vehicle receives the best care possible.
              </p>
              <div className="grid grid-cols-2 gap-8 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                {[
                  { icon: <UserCheck className="w-6 h-6" />, text: "Expert Team" },
                  { icon: <Timer className="w-6 h-6" />, text: "Quick Service" },
                  { icon: <Shield className="w-6 h-6" />, text: "Quality Guarantee" },
                  { icon: <ThumbsUp className="w-6 h-6" />, text: "Customer Satisfaction" },
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                      {React.cloneElement(item.icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <span className="text-white font-medium text-lg group-hover:text-orange-400 transition-colors duration-300">{item.text}</span>
                  </div>
                ))}
              </div>
              <div className="pt-8 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                <Link
                  href="/about"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
                >
                  Learn More About Us
                  <svg className="w-5 h-5 ml-2 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              {/* This empty div creates space for the background image to be more visible on the right side */}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-9xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[600px]">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/10 to-orange-600/10 rounded-3xl" />
              <Image
                src="/2.jpeg"
                alt="Professional auto service"
                fill
                className="object-cover rounded-r-3xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
                Why Choose Us?
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Expert Technicians",
                    description: "Certified professionals with extensive experience in modern vehicles",
                    icon: <UserCheck className="w-6 h-6" />,
                  },
                  {
                    title: "Quick Service",
                    description: "Efficient service without compromising on quality",
                    icon: <Timer className="w-6 h-6" />,
                  },
                  {
                    title: "Quality Parts",
                    description: "Only genuine and high-quality replacement parts",
                    icon: <Shield className="w-6 h-6" />,
                  },
                  {
                    title: "Customer Satisfaction",
                    description: "Dedicated to exceeding your expectations",
                    icon: <ThumbsUp className="w-6 h-6" />,
                  },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <div className="p-2 rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 transform group-hover:scale-110 transition-transform duration-300">
                      {React.cloneElement(feature.icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-block px-8 py-4 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full font-bold hover:opacity-90 transition-all duration-300"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ready to Experience Professional Auto Care?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Book an appointment today and let our experts take care of your vehicle
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-black rounded-full font-bold hover:scale-105 hover:shadow-xl transition-all duration-300"
          >
            Schedule Service
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
