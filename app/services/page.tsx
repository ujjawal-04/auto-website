"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  Wrench, 
  Disc, 
  Zap, 
  Cog, 
  Thermometer, 
  ClipboardCheck 
} from "lucide-react"
import React from "react"

export default function ServicesPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const services = [
    {
      title: "Engine Diagnostics & Repair",
      description: "Complete engine diagnostics using advanced computer systems and expert repair services for all types of engine issues.",
      features: [
        "Computer diagnostics",
        "Engine repair & replacement",
        "Performance tuning",
        "Regular maintenance"
      ],
      icon: <Wrench className="w-8 h-8" />
    },
    {
      title: "Brake System Services",
      description: "Professional brake inspection, repair, and maintenance services to ensure your vehicle's safety system is working perfectly.",
      features: [
        "Brake pad replacement",
        "Rotor resurfacing",
        "Brake fluid service",
        "ABS system repair"
      ],
      icon: <Disc className="w-8 h-8" />
    },
    {
      title: "Electrical Systems",
      description: "Comprehensive electrical system diagnostics and repair for modern vehicles.",
      features: [
        "Battery testing & replacement",
        "Alternator repair",
        "Starter motor service",
        "Electrical diagnostics"
      ],
      icon: <Zap className="w-8 h-8" />
    },
    {
      title: "Transmission Service",
      description: "Expert transmission maintenance and repair services to keep your vehicle running smoothly.",
      features: [
        "Transmission fluid service",
        "Clutch repair",
        "Transmission repair",
        "Differential service"
      ],
      icon: <Cog className="w-8 h-8" />
    },
    {
      title: "AC & Heating",
      description: "Complete climate control system services to keep you comfortable year-round.",
      features: [
        "AC recharge & repair",
        "Heater core service",
        "Compressor replacement",
        "Temperature control repair"
      ],
      icon: <Thermometer className="w-8 h-8" />
    },
    {
      title: "Preventive Maintenance",
      description: "Regular maintenance services to prevent major repairs and extend vehicle life.",
      features: [
        "Oil changes",
        "Filter replacement",
        "Fluid services",
        "Multi-point inspection"
      ],
      icon: <ClipboardCheck className="w-8 h-8" />
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={isScrolled} />
      
      {/* Header */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-gray-900 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Professional auto repair services delivered by certified technicians
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 group hover:shadow-2xl transition-all duration-300"
              >
                <div className="mb-6 flex items-center">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 transform group-hover:scale-110 transition-transform duration-300">
                    {React.cloneElement(service.icon, { className: "w-8 h-8 text-white" })}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 ml-4">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <span className="w-1.5 h-1.5 bg-orange-600 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600 mb-8">
            Need Our Services?
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Contact us today to schedule an appointment or learn more about our services
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full font-bold hover:opacity-90 transition-all duration-300"
          >
            Schedule Service
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
