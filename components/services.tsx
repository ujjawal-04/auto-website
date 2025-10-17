"use client"

import { 
  Wrench, 
  Gauge,
  CheckCircle
} from "lucide-react"
import { useState, useEffect, useRef } from "react"
import { storage } from "@/lib/storage"

// Type definitions
type ColorType = "amber" | "rose" | "emerald" | "violet" | "cyan" | "indigo" | "fuchsia" | "orange" | "green" | "purple"

interface AnimatedProgressProps {
  progress: number
  isActive: boolean
  delay?: number
  color?: ColorType
}

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
  color: ColorType
  highlight: string
  image?: string
}

interface TiltCardProps {
  children: React.ReactNode
  feature: Feature
}

interface ServiceType {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

// Custom animated progress component
function AnimatedProgress({ progress, isActive, delay = 0, color = "amber" }: AnimatedProgressProps) {
  const [currentProgress, setCurrentProgress] = useState(0)

  useEffect(() => {
    if (isActive) {
      setCurrentProgress(0)
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setCurrentProgress((prev) => {
            if (prev >= 100) {
              clearInterval(interval)
              return 100
            }
            return prev + Math.random() * 5 + 1
          })
        }, 80)

        return () => clearInterval(interval)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [isActive, delay])

  const getProgressColor = () => {
    switch(color) {
      case "rose": return "from-rose-400 via-rose-500 to-rose-600"
      case "emerald": return "from-emerald-400 via-emerald-500 to-emerald-600"
      case "violet": return "from-violet-400 via-violet-500 to-violet-600"
      case "cyan": return "from-cyan-400 via-cyan-500 to-cyan-600"
      case "indigo": return "from-indigo-400 via-indigo-500 to-indigo-600"
      case "fuchsia": return "from-fuchsia-400 via-fuchsia-500 to-fuchsia-600"
      case "orange": return "from-orange-400 via-orange-500 to-orange-600"
      default: return "from-amber-400 via-amber-500 to-amber-600"
    }
  }

  const getIconColor = () => {
    switch(color) {
      case "rose": return "text-rose-500"
      case "emerald": return "text-emerald-500"
      case "violet": return "text-violet-500"
      case "cyan": return "text-cyan-500"
      case "indigo": return "text-indigo-500"
      case "fuchsia": return "text-fuchsia-500"
      case "orange": return "text-orange-500"
      default: return "text-amber-500"
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className={`text-sm font-bold ${getIconColor()}`}>
            {Math.round(currentProgress)}%
          </span>
          <div
            style={{
              transform: currentProgress === 100 ? "scale(1)" : "scale(0)",
              opacity: currentProgress === 100 ? 1 : 0,
              transition: "all 0.6s ease",
              transitionDelay: currentProgress === 100 ? "0.4s" : "0s",
            }}
          >
            <CheckCircle className={`h-6 w-6 ${getIconColor()}`} />
          </div>
        </div>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${getProgressColor()} rounded-full relative`}
          style={{
            width: `${currentProgress}%`,
            transition: "width 0.5s ease-out",
          }}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent ${
              currentProgress < 100 ? "animate-pulse" : ""
            }`}
          />
        </div>
      </div>
    </div>
  )
}

// Updated TiltCard component with 3D effects
function TiltCard({ children, feature }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = (y - centerY) / 20
    const rotateY = (centerX - x) / 20

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const getBgGradient = () => {
    switch(feature.color) {
      case "rose": return "from-rose-50 to-rose-100"
      case "emerald": return "from-emerald-50 to-emerald-100"
      case "violet": return "from-violet-50 to-violet-100"
      case "cyan": return "from-cyan-50 to-cyan-100"
      case "indigo": return "from-indigo-50 to-indigo-100"
      case "fuchsia": return "from-fuchsia-50 to-fuchsia-100"
      case "orange": return "from-orange-50 to-orange-100"
      default: return "from-amber-50 to-amber-100"
    }
  }

  return (
    <div
      ref={cardRef}
      className={`relative p-6 bg-gradient-to-br ${getBgGradient()} rounded-xl shadow-lg transition-all duration-300`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>
      {isHovered && (
        <div 
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"
          style={{
            backgroundSize: '200% 100%',
            animation: 'shimmer 2s infinite linear'
          }}
        />
      )}
    </div>
  )
}

// Updated Services Component
export default function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)  
  const [services, setServices] = useState<ServiceType[]>([])

  useEffect(() => {
    const content = storage.getContent()
    setServices(content.services || [])
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  if (!services) return null

  const features: Feature[] = [
    {
      icon: <Wrench className="h-6 w-6" />,
      title: "Auto Repair",
      description: services.find(service => service.title === "Auto Repair")?.description || "",
      color: "orange",
      highlight: "Expert repairs for all makes and models",
      image: "/images/repair.jpg"
    },
    {
      icon: <Gauge className="h-6 w-6" />,
      title: "Diagnostics",
      description: services.find(service => service.title === "Diagnostics")?.description || "",
      color: "cyan",
      highlight: "State-of-the-art diagnostic equipment",
      image: "/images/diagnostic.jpg"
    },
    // ... other features
  ]

  return (
    <section ref={sectionRef} className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-gradient-to-r from-gray-900 to-orange-600 text-white rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Professional Auto Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive automotive services with state-of-the-art equipment and experienced technicians.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <TiltCard key={feature.title} feature={feature}>
              <div className="relative h-full">
                <div className={`text-${feature.color}-600 mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {feature.description}
                </p>
                <div className="mt-4">
                  <span className={`inline-block px-3 py-1 bg-${feature.color}-100 text-${feature.color}-800 rounded-full text-sm font-medium`}>
                    {feature.highlight}
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Service Location Map */}
        <div className="mt-16 rounded-xl overflow-hidden shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
          <div className="aspect-w-16 aspect-h-9">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&q=auto+repair+shop"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
