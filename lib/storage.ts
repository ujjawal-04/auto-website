export interface WebsiteContent {
  hero: {
    title: string;
    subtitle: string;
    ctaText: string;
    image: string;
    buttonText: string;
  };
  services: Array<{
    id: string;
    icon: string;
    title: string;
    description: string;
    color: string;
  }>;
  about: {
    title: string;
    description: string;
    image: string;
    features: string[];
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    hours: string;
  };
  testimonials: Array<{
    id: string;
    name: string;
    rating: number;
    text: string;
  }>;
  footer: {
    companyName: string;
    tagline: string;
  };
}

const DEFAULT_CONTENT: WebsiteContent = {
  hero: {
    title: "Premium Auto Repair Services",
    subtitle: "Expert technicians, transparent pricing, guaranteed satisfaction",
    ctaText: "Book Your Service Now",
    buttonText: "Get Started",
    image: "/professional-auto-mechanic-working-on-car-engine.jpg",
  },
  services: [
    {
      id: "1",
      icon: "🔧",
      title: "Dent & Scratch Repair",
      description: "Expert restoration of dents and scratches",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "2",
      icon: "⚙️",
      title: "Engine Repair",
      description: "Complete engine diagnostics and repair",
      color: "from-orange-500 to-orange-600",
    },
    {
      id: "3",
      icon: "🛡️",
      title: "Insurance Repair",
      description: "Seamless insurance coordination",
      color: "from-green-500 to-green-600",
    },
    {
      id: "4",
      icon: "⚡",
      title: "Electrical Systems",
      description: "Advanced electrical diagnostics",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      id: "5",
      icon: "💧",
      title: "Fluid Systems",
      description: "Coolant and fluid maintenance",
      color: "from-red-500 to-red-600",
    },
    {
      id: "6",
      icon: "❄️",
      title: "AC Service",
      description: "Air conditioning repair and maintenance",
      color: "from-cyan-500 to-cyan-600",
    },
  ],
  about: {
    title: "About ProAuto",
    description: "With over 15 years of experience, ProAuto has become the go-to destination for quality auto repair.",
    image: "/auto-repair-shop-team-working-together.jpg",
    features: ["Certified Technicians", "Latest Technology", "All Makes & Models", "Transparent Pricing"],
  },  contact: {
    phone: "(555) 123-4567",
    email: "info@proauto.com",
    address: "123 Auto Street, Car City, CC 12345",
    hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-4PM",
  },
  testimonials: [
    {
      id: "1",
      name: "John Smith",
      rating: 5,
      text: "Excellent service and professional team! Highly recommend ProAuto.",
    },
    {
      id: "2",
      name: "Sarah Johnson",
      rating: 5,
      text: "Best auto repair shop in town. Fast, reliable, and honest pricing.",
    },
    {
      id: "3",
      name: "Mike Wilson",
      rating: 5,
      text: "Great experience! The technicians were knowledgeable and courteous.",
    },
  ],
  footer: {
    companyName: "ProAuto",
    tagline: "Premium Auto Repair Services",
  },
};

export const storage = {
  getContent: (): WebsiteContent => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("website_content");
      return stored ? JSON.parse(stored) : DEFAULT_CONTENT;
    }
    return DEFAULT_CONTENT;
  },

  saveContent: (content: WebsiteContent): void => {
    if (typeof window !== "undefined") {
      localStorage.setItem("website_content", JSON.stringify(content));
    }
  },

  resetToDefault: (): WebsiteContent => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("website_content");
    }
    return DEFAULT_CONTENT;
  },
};
