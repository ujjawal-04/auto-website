"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Star, MessageSquare, Users } from "lucide-react"
import React from 'react'

export default function AboutPage() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navigation isScrolled={isScrolled} />
      
      {/* Header */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-gray-900 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About Us</h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Your trusted partner in professional auto care and repair services
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px]">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/10 to-orange-600/10 rounded-3xl" />
              <Image
                src="/6.jpg"
                alt="Our auto repair facility"
                fill
                className="object-cover rounded-3xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
                Professional Auto Care
              </h2>
              <p className="text-gray-600 text-lg">
                We are a modern auto repair facility equipped with the latest diagnostic tools and technology. Our commitment to quality service and customer satisfaction sets us apart in the automotive repair industry.
              </p>
              <p className="text-gray-600 text-lg">
                We understand that your vehicle is a crucial part of your daily life, which is why we strive to provide efficient, reliable, and transparent service for every customer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Quality Service",
                description: "We never compromise on the quality of our service, using only high-grade parts and thorough repair procedures.",
                icon: <Star className="w-8 h-8 text-orange-600" />
              },
              {
                title: "Transparency",
                description: "Clear communication and detailed explanations of all repairs and costs before any work begins.",
                icon: <MessageSquare className="w-8 h-8 text-orange-600" />
              },
              {
                title: "Customer Focus",
                description: "Your satisfaction is our priority. We work to exceed expectations with every service.",
                icon: <Users className="w-8 h-8 text-orange-600" />
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-xl text-center group hover:shadow-2xl transition-all duration-300">
                <div className="mb-4 flex justify-center">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 transform group-hover:scale-110 transition-transform duration-300">
                    {React.cloneElement(value.icon, { className: "w-8 h-8 text-white" })}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-8">
            Ready to Experience Our Service?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Schedule an appointment today and see the difference professional auto care can make
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-gray-900 rounded-full font-bold hover:bg-opacity-90 transition-all duration-300"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
