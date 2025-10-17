"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { storage } from '@/lib/storage'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const [heroContent, setHeroContent] = useState<{
    title: string;
    subtitle: string;
    buttonText: string;
    ctaText: string;
  }>({
    title: '',
    subtitle: '',
    buttonText: '',
    ctaText: ''
  })
  const [currentImage, setCurrentImage] = useState(0)

  const images = [
    '/3.jpeg',
    '/4.jpeg',
    '/5.jpeg',
    '/7.jpg',
  ]

  useEffect(() => {
    setIsVisible(true)
    const content = storage.getContent()
    setHeroContent(content.hero)

    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images.length])

  if (!heroContent) return null

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-white">
      {/* Background Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full blur-3xl opacity-10 animate-float" />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
           <div className={`space-y-6 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="inline-block animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <span className="px-4 py-2 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full text-sm font-semibold hover:opacity-90 transition-all duration-300 cursor-pointer">
                ✨ Premium Auto Services
              </span>
            </div>

            <div className="space-y-2">
              <h1
                className="text-5xl md:text-6xl font-black text-gray-900 leading-tight animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                {heroContent.title.split(" ").slice(0, -2).join(" ")}
              </h1>
              <h1
                className="text-5xl md:text-6xl font-black leading-tight animate-fade-in-up"
                style={{ animationDelay: "0.3s" }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
                  {heroContent.title.split(" ").slice(-2).join(" ")}
                </span>
              </h1>
            </div>

            <p
              className="text-lg text-gray-600 max-w-lg leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              {heroContent.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
              <button className="group relative px-8 py-4 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full font-bold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <span className="relative z-10">{heroContent.buttonText}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              <button className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-full font-bold hover:bg-gray-900/5 hover:shadow-lg transition-all duration-300 hover:scale-105 hover:border-orange-600 hover:text-orange-600">
                {heroContent.ctaText}
              </button>
            </div>

          </div>

          {/* Right Image Carousel */}
          <div className={`relative h-96 w-3xl  md:h-[500px] mr-5 ${isVisible ? "animate-slide-in-right" : "opacity-0"}`}>
            {images.map((src, index) => (
              <div
                key={src}
                className={`absolute inset-0 transition-opacity duration-1000 rounded-3xl overflow-hidden ${
                  index === currentImage ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <Image
                  src={src}
                  alt={`Auto service image ${index + 1}`}
                  fill
                  className="object-cover"
                  priority={index === 0}
                />
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/10 to-orange-600/10 rounded-3xl" />
          </div>
        </div>
      </div>

    </section>
  )
}
