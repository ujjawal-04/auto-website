"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { storage, WebsiteContent } from "@/lib/storage"

// Password Lock Component
function AdminLock({ onUnlock }: { onUnlock: () => void }) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const ADMIN_PASSWORD = "proauto123" // Change this to your desired password

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setError("")
      onUnlock()
    } else {
      setError("Invalid password")
      setPassword("")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-pink-50 flex items-center justify-center p-4">
      {/* Background Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-30 animate-float" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-30 animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-gray-900 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl">
            <span className="text-white font-bold text-2xl">PA</span>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
          <h1 className="text-3xl font-black bg-gradient-to-r from-gray-900 to-orange-600  bg-clip-text text-transparent text-center mb-2">
            ProAuto Admin
          </h1>
          <p className="text-center text-gray-600 mb-8">Enter password to access the dashboard</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError("")
                }}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>

            {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gray-900 to-orange-600  text-white font-bold py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              Unlock Dashboard
            </button>
          </form>

          <div className="mt-8 p-4 bg-purple-50 rounded-xl border border-purple-200">
            <p className="text-xs text-gray-600 text-center">
              <span className="font-semibold">Demo Password:</span> proauto123
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  const [content, setContent] = useState<WebsiteContent | null>(null)
  const [activeTab, setActiveTab] = useState("hero")
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle")
  const [showNotification, setShowNotification] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)

  useEffect(() => {
    setContent(storage.getContent())
  }, [])

  const handleSave = () => {
    if (content) {
      setSaveStatus("saving")
      setTimeout(() => {
        storage.saveContent(content)
        setSaveStatus("saved")
        setShowNotification(true)
        setTimeout(() => {
          setSaveStatus("idle")
          setShowNotification(false)
        }, 2000)
      }, 500)
    }
  }

  const handleReset = () => {
    if (confirm("⚠️ Are you sure you want to reset all content to default? This cannot be undone!")) {
      setContent(storage.resetToDefault())
      setSaveStatus("saved")
      setShowNotification(true)
      setTimeout(() => {
        setSaveStatus("idle")
        setShowNotification(false)
      }, 2000)
    }
  }

  if (!isUnlocked) {
    return <AdminLock onUnlock={() => setIsUnlocked(true)} />
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full animate-pulse mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading Admin Dashboard...</p>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-white">
      {/* Background Gradient Blobs */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
        <div className="absolute -bottom-8 right-1/4 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-gradient-to-r from-gray-900 to-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float" style={{ animationDelay: "4s" }}></div>
      </div>

      {/* Notification Toast */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-down">
          <div className="bg-gradient-to-r from-gray-900 to-orange-600 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 backdrop-blur-xl">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a 1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">Saved successfully!</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="sticky top-0 z-40 bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-orange-600 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-all duration-300"></div>
              <div className="relative w-16 h-16 bg-gradient-to-r from-gray-900 to-orange-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                PA
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">ProAuto</h1>
              <p className="text-sm text-gray-600 font-medium">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleReset}
              className="group px-6 py-3 text-sm font-bold text-gray-900 bg-white border-2 border-gray-900 rounded-xl hover:border-orange-600 hover:text-orange-600 transition-all duration-300 hover:shadow-lg transform hover:scale-105"
            >
              🔄 Reset
            </button>
            <button
              onClick={handleSave}
              disabled={saveStatus !== "idle"}
              className={`px-8 py-3 font-bold rounded-xl transition-all duration-300 text-white transform shadow-lg ${
                saveStatus === "saved"
                  ? "bg-gradient-to-r from-gray-900 to-orange-600 scale-105"
                  : saveStatus === "saving"
                    ? "bg-gradient-to-r from-gray-900 to-orange-600 cursor-not-allowed scale-95 animate-pulse"
                    : "bg-gradient-to-r from-gray-900 to-orange-600 hover:scale-105 hover:shadow-2xl"
              }`}
            >
              {saveStatus === "saving" ? "⏳ Saving..." : saveStatus === "saved" ? "✓ Saved!" : "💾 Save"}
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden sticky top-28 shadow-lg transition-all duration-300">
              <div className="bg-gradient-to-r from-gray-900 to-orange-600 px-6 py-4">
                <h3 className="font-black text-white text-lg">Sections</h3>
              </div>
              <nav className="space-y-2 p-4">
                {[
                  { id: "hero", label: "🏠 Hero" },
                  { id: "services", label: "🔧 Services" },
                  { id: "about", label: "ℹ️ About" },
                  { id: "testimonials", label: "⭐ Reviews" },
                  { id: "contact", label: "📞 Contact" },
                  { id: "footer", label: "🔗 Footer" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-5 py-3 rounded-xl font-bold transition-all duration-300 transform ${
                      activeTab === tab.id
                        ? "bg-gradient-to-r from-gray-900 to-orange-600 text-white shadow-lg scale-105"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Hero Section */}
            {activeTab === "hero" && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 animate-fade-in-up shadow-lg">
                <div className="flex items-center gap-4 mb-8">
                  <div className="text-5xl">🏠</div>
                  <div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">Hero Section</h2>
                    <p className="text-gray-600 text-sm mt-1">Customize your main banner</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600 transition-colors">Main Title</label>
                    <input
                      type="text"
                      value={content.hero.title}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, title: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      placeholder="Enter hero title"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600 transition-colors">Subtitle</label>
                    <textarea
                      value={content.hero.subtitle}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, subtitle: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={3}
                      placeholder="Enter hero subtitle"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-300 mb-2 group-hover:text-purple-400 transition-colors">CTA Button Text</label>
                    <input
                      type="text"
                      value={content.hero.ctaText}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, ctaText: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white placeholder-gray-500 text-lg backdrop-blur-xl"
                      placeholder="Enter CTA text"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-300 mb-2 group-hover:text-purple-400 transition-colors">Hero Image URL</label>
                    <input
                      type="text"
                      value={content.hero.image}
                      onChange={(e) =>
                        setContent({ ...content, hero: { ...content.hero, image: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white/5 border-2 border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300 text-white placeholder-gray-500 backdrop-blur-xl"
                      placeholder="/path/to/image.jpg"
                    />
                  </div>
                  {content.hero.image && (
                    <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border-2 border-white/10">
                      <p className="text-sm font-semibold text-gray-300 mb-3">✨ Image Preview:</p>
                      <Image src={content.hero.image} alt="Hero" className="w-full h-48 object-cover rounded-lg" />
                    </div>
                  )}
                </div>
              </div>
            )}
            {/* Services Section */}
            {activeTab === "services" && (
              <div className="space-y-6 animate-fade-in-up">
                <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="text-5xl">🔧</div>
                    <div>
                      <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">Services</h2>
                      <p className="text-gray-600 text-sm mt-1">Manage all your services</p>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {content.services.map((service, index) => (
                      <div
                        key={service.id}
                        className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-orange-600 hover:shadow-2xl transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl font-bold text-gray-900">Service {index + 1}</h3>
                          <span className="text-3xl">{service.icon}</span>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Title</label>
                            <input
                              type="text"
                              value={service.title}
                              onChange={(e) => {
                                const updated = [...content.services]
                                updated[index].title = e.target.value
                                setContent({ ...content, services: updated })
                              }}
                              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Description</label>
                            <textarea
                              value={service.description}
                              onChange={(e) => {
                                const updated = [...content.services]
                                updated[index].description = e.target.value
                                setContent({ ...content, services: updated })
                              }}
                              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900"
                              rows={2}
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* About Section */}
            {activeTab === "about" && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 animate-fade-in-up shadow-lg">
                <div className="flex items-center gap-4 mb-8">
                  <div className="text-5xl">ℹ️</div>
                  <div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">About Section</h2>
                    <p className="text-gray-600 text-sm mt-1">Update about information</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Title</label>
                    <input
                      type="text"
                      value={content.about.title}
                      onChange={(e) =>
                        setContent({ ...content, about: { ...content.about, title: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Description</label>
                    <textarea
                      value={content.about.description}
                      onChange={(e) =>
                        setContent({ ...content, about: { ...content.about, description: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={4}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Image URL</label>
                    <input
                      type="text"
                      value={content.about.image}
                      onChange={(e) =>
                        setContent({ ...content, about: { ...content.about, image: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  {content.about.image && (
                    <div className="mt-6 p-4 bg-white rounded-xl border-2 border-gray-200">
                      <p className="text-sm font-semibold text-gray-700 mb-3">✨ Image Preview:</p>
                      <Image src={content.about.image} alt="About" width={800} height={400} className="w-full h-48 object-cover rounded-lg" />
                    </div>
                  )}
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">Features (comma-separated)</label>
                    <textarea
                      value={content.about.features.join(", ")}
                      onChange={(e) =>
                        setContent({
                          ...content,
                          about: { ...content.about, features: e.target.value.split(",").map((f) => f.trim()) },
                        })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Testimonials Section */}
            {activeTab === "testimonials" && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 animate-fade-in-up shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                  <div className="text-4xl">⭐</div>
                  <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">Testimonials</h2>
                </div>
                <div className="space-y-6">
                  {content.testimonials.map((testimonial, index) => (
                    <div
                      key={testimonial.id}
                      className="p-6 bg-white border-2 border-gray-200 rounded-xl hover:border-orange-600 hover:shadow-2xl transition-all duration-300"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-lg font-bold text-gray-900">Testimonial {index + 1}</h3>
                        <div className="flex gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={i < testimonial.rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Client Name</label>
                          <input
                            type="text"
                            value={testimonial.name}
                            onChange={(e) => {
                              const updated = [...content.testimonials]
                              updated[index].name = e.target.value
                              setContent({ ...content, testimonials: updated })
                            }}
                            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Testimonial Text</label>
                          <textarea
                            value={testimonial.text}
                            onChange={(e) => {
                              const updated = [...content.testimonials]
                              updated[index].text = e.target.value
                              setContent({ ...content, testimonials: updated })
                            }}
                            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900"
                            rows={2}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contact Section */}
            {activeTab === "contact" && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 animate-fade-in-up shadow-lg">
                <div className="flex items-center gap-4 mb-8">
                  <div className="text-5xl">📞</div>
                  <div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">Contact Information</h2>
                    <p className="text-gray-600 text-sm mt-1">Update your contact details</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">📱 Phone</label>
                    <input
                      type="tel"
                      value={content.contact.phone}
                      onChange={(e) =>
                        setContent({ ...content, contact: { ...content.contact, phone: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">📧 Email</label>
                    <input
                      type="email"
                      value={content.contact.email}
                      onChange={(e) =>
                        setContent({ ...content, contact: { ...content.contact, email: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">📍 Address</label>
                    <textarea
                      value={content.contact.address}
                      onChange={(e) =>
                        setContent({ ...content, contact: { ...content.contact, address: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={2}
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600">⏰ Business Hours</label>
                    <textarea
                      value={content.contact.hours}
                      onChange={(e) =>
                        setContent({ ...content, contact: { ...content.contact, hours: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Footer Section */}
            {activeTab === "footer" && (
              <div className="bg-white rounded-2xl border border-gray-200 p-8 space-y-6 animate-fade-in-up shadow-lg">
                <div className="flex items-center gap-4 mb-8">
                  <div className="text-5xl">🔗</div>
                  <div>
                    <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-orange-600">Footer</h2>
                    <p className="text-gray-600 text-sm mt-1">Update footer information</p>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600 transition-colors">Company Name</label>
                    <input
                      type="text"
                      value={content.footer.companyName}
                      onChange={(e) =>
                        setContent({ ...content, footer: { ...content.footer, companyName: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-bold text-gray-700 mb-2 group-hover:text-orange-600 transition-colors">Tagline</label>
                    <textarea
                      value={content.footer.tagline}
                      onChange={(e) =>
                        setContent({ ...content, footer: { ...content.footer, tagline: e.target.value } })
                      }
                      className="w-full px-5 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-600 transition-all duration-300 text-gray-900 placeholder-gray-500"
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
