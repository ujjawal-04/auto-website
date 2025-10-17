"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"

export default function Footer() {
  const [footerData, setFooterData] = useState<{ companyName: string; tagline: string } | null>(null)
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const content = storage.getContent()
    setFooterData(content.footer)
  }, [])

  if (!footerData) return null

  const footerLinks = ["About", "Services", "Contact", "Privacy Policy"]
  const socialLinks = [
    { icon: "f", label: "Facebook" },
    { icon: "𝕏", label: "Twitter" },
    { icon: "in", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Main Footer Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-gray-900 to-orange-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300">
                <span className="text-white font-bold text-xl">PA</span>
              </div>
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">
                {footerData.companyName}
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Your trusted partner for professional auto services and exceptional maintenance solutions.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Quick Links</h3>
            <div className="grid grid-cols-1 gap-4">
              {footerLinks.slice(0, 2).map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-600 hover:text-orange-600 transition-all duration-300 hover:translate-x-1 inline-flex items-center group"
                >
                  <span className="w-2 h-2 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3 - Support */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Support</h3>
            <div className="grid grid-cols-1 gap-4">
              {footerLinks.slice(2).map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-600 hover:text-orange-600 transition-all duration-300 hover:translate-x-1 inline-flex items-center group"
                >
                  <span className="w-2 h-2 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4 - Connect */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Connect With Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="group"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-r from-gray-900 to-orange-600 text-white shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Follow us on social media for updates, tips, and special offers.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 text-sm">
              © {currentYear} {footerData.companyName}. All rights reserved.
            </p>
            <p className="text-gray-600 text-sm">
              Crafted with excellence for your automotive needs
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
