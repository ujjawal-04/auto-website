"use client"

import { useState } from "react"
import Link from "next/link"

interface NavigationProps {
  isScrolled: boolean
}

export default function Navigation({ isScrolled }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const navItems = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ease-out ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100" 
          : "bg-white/50 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-orange-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-2xl group-hover:shadow-orange-500/50 transition-all duration-300 group-hover:scale-110">
              <span className="text-white text-xl font-bold">PA</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-orange-600 bg-clip-text text-transparent hidden sm:inline">
              ProAuto
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-gray-700 hover:text-orange-600 font-medium transition-colors duration-300"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/admin" className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-orange-600 transition-all duration-300">
              Admin
            </Link>
            <Link
              href="/contact"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-gray-900 to-orange-600 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="sr-only">Open menu</span>
            {/* Menu icon */}
            <div className="w-6 h-6 flex flex-col justify-center items-center gap-1.5">
              <span className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${isOpen ? "opacity-0" : ""}`} />
              <span className={`w-6 h-0.5 bg-gray-900 transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-6 pt-4 space-y-3 animate-slide-down">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-gray-700 hover:text-orange-600 font-medium transition-colors duration-300"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block px-4 py-2 text-center text-white bg-gradient-to-r from-gray-900 to-orange-600 rounded-full hover:shadow-lg transition-all duration-300"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
