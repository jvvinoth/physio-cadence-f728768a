export const siteContent = {
  businessName: "Physio Cadence",
  tagline: "Restore Your Rhythm, Reclaim Your Motion",
  description: "Expert physiotherapy clinic in Chennai specializing in sports injury treatment, rehabilitation, and personalized therapy sessions for optimal recovery and wellness.",
  location: "Chennai, Tamil Nadu",
  contact: {
    email: "vinoth@gmail.com",
    phone: "+9123456789",
  },
  
  hero: {
    headline: "Your Journey to Pain-Free Movement Starts Here",
    subheadline: "Evidence-based physiotherapy tailored to your body's unique rhythm. From sports injuries to rehabilitation, we help you move better, feel stronger, and live fully.",
    ctaText: "Book Your Consultation",
    ctaSecondary: "View Our Services",
    imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Modern physiotherapy clinic with professional treatment facilities",
  },

  services: [
    {
      title: "Physiotherapy Sessions",
      description: "Personalized one-on-one therapy sessions designed to address your specific condition. Our evidence-based approach combines manual therapy, therapeutic exercises, and advanced modalities to accelerate healing.",
      icon: "🏥",
      features: [
        "Comprehensive assessment",
        "Customized treatment plans",
        "Progress tracking & adjustments",
      ],
    },
    {
      title: "Sports Injury Treatment",
      description: "Get back in the game faster with specialized sports injury care. We treat everything from acute injuries to overuse conditions, helping athletes of all levels return to peak performance safely.",
      icon: "⚡",
      features: [
        "Injury diagnosis & treatment",
        "Performance optimization",
        "Return-to-sport protocols",
      ],
    },
    {
      title: "Rehabilitation Programs",
      description: "Structured rehabilitation programs for post-surgical recovery, chronic pain management, and mobility restoration. We guide you through every phase of recovery with expert care and support.",
      icon: "💪",
      features: [
        "Post-surgical rehabilitation",
        "Chronic pain management",
        "Mobility restoration",
      ],
    },
  ],

  about: {
    title: "Expert Care, Proven Results",
    subtitle: "Your Health, Our Mission",
    description: "At Physio Cadence, we believe in treating the whole person, not just symptoms. Our clinic combines cutting-edge physiotherapy techniques with a patient-centered approach to deliver exceptional outcomes.",
    stats: [
      { value: "10+", label: "Years Experience" },
      { value: "2000+", label: "Patients Treated" },
      { value: "95%", label: "Success Rate" },
      { value: "100%", label: "Dedicated Care" },
    ],
    certifications: [
      "Licensed Physiotherapists",
      "Sports Medicine Certified",
      "Orthopedic Specialists",
      "Continuous Professional Development",
    ],
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=2070&auto=format&fit=crop",
    imageAlt: "Professional physiotherapist working with patient",
  },

  process: {
    title: "Your Path to Recovery",
    subtitle: "How We Work With You",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        description: "We begin with a thorough evaluation of your condition, medical history, and recovery goals. Our comprehensive assessment identifies the root cause of your pain or limitation.",
        icon: "🔍",
      },
      {
        number: "02",
        title: "Custom Strategy",
        description: "Based on your assessment, we develop a personalized treatment plan tailored to your specific needs, lifestyle, and goals. Every plan is evidence-based and goal-oriented.",
        icon: "📋",
      },
      {
        number: "03",
        title: "Active Treatment",
        description: "Through hands-on therapy, guided exercises, and advanced techniques, we work together to restore your movement, reduce pain, and build strength progressively.",
        icon: "🎯",
      },
      {
        number: "04",
        title: "Long-term Wellness",
        description: "We equip you with the knowledge and tools to maintain your progress. Our goal is sustainable recovery and injury prevention for lifelong wellness.",
        icon: "✨",
      },
    ],
  },

  testimonials: [
    {
      quote: "After a severe knee injury, I thought my running days were over. Physio Cadence not only helped me recover completely but also improved my form. I'm now running faster than before!",
      author: "Priya Sharma",
      role: "Marathon Runner",
      rating: 5,
    },
    {
      quote: "The team at Physio Cadence is exceptional. They took the time to understand my chronic back pain and created a program that actually worked. Three months later, I'm pain-free!",
      author: "Rajesh Kumar",
      role: "Software Engineer",
      rating: 5,
    },
    {
      quote: "Professional, caring, and highly skilled. The rehabilitation program after my ACL surgery was perfectly structured. I regained full mobility ahead of schedule. Highly recommend!",
      author: "Anita Desai",
      role: "Badminton Player",
      rating: 5,
    },
  ],

  cta: {
    title: "Ready to Start Your Recovery Journey?",
    subtitle: "Take the first step towards pain-free movement and optimal wellness.",
    primaryText: "Book Your Consultation",
    secondaryText: "Call us at +9123456789",
  },

  contact: {
    title: "Get In Touch",
    subtitle: "We're here to answer your questions and schedule your first visit.",
    formLabels: {
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      message: "Tell us about your concern",
      submit: "Send Message",
    },
    placeholders: {
      name: "John Doe",
      email: "john@example.com",
      phone: "+91 12345 67890",
      message: "Describe your condition or question...",
    },
  },

  footer: {
    description: "Professional physiotherapy clinic dedicated to helping you achieve optimal health and movement.",
    quickLinks: [
      { label: "Services", href: "#services" },
      { label: "About Us", href: "#about" },
      { label: "Our Process", href: "#process" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    hours: [
      { day: "Monday - Friday", time: "8:00 AM - 8:00 PM" },
      { day: "Saturday", time: "9:00 AM - 5:00 PM" },
      { day: "Sunday", time: "Closed" },
    ],
    social: [
      { platform: "Facebook", url: "#" },
      { platform: "Instagram", url: "#" },
      { platform: "LinkedIn", url: "#" },
    ],
  },
} as const;

export type SiteContent = typeof siteContent;
