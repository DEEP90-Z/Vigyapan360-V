// Global website constants and placeholders for Vigyapan360

export const AGENCY_NAME = "Vigyapan360";

export const LOGO_PATH = "/Vigyapan long logo.png";

export const NAV_LINKS = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Work" },
  { id: "stats", label: "Stats" },
  { id: "faq", label: "FAQ" },
];

export const MARQUEE_TEXTS = [
  "STRATEGY",
  "DESIGN",
  "DEVELOPMENT",
  "BRANDING",
  "MARKETING",
  "CREATIVE",
  "DIGITAL EXPERIENCES",
  "INNOVATION",
];

export const SERVICES = [
  {
    id: "01",
    title: "Brand Strategy & Identity",
    description: "Creating premium visual identities, typography guidelines, and complete brand systems that establish immediate luxury and market authority.",
    details: ["Brand Positioning", "Visual Identity Systems", "Brand Guidelines", "Style Direction"]
  },
  {
    id: "02",
    title: "Bespoke Web design & Development",
    description: "Award-winning creative frontend designs, interactive visual layouts, and responsive, fluid web applications built with custom motion frameworks.",
    details: ["Creative UI/UX Design", "React & Vite Systems", "Framer Motion & GSAP", "Lenis Smooth Scroll"]
  },
  {
    id: "03",
    title: "Digital Advertising & Campaigns",
    description: "High-performance digital advertising campaigns designed for Meta, Google, and Linkedin platforms to scale conversion rates.",
    details: ["Meta Ads Strategy", "Paid Search Campaigns", "Ad Creatives Production", "ROI Optimization"]
  },
  {
    id: "04",
    title: "Social Media & Storytelling",
    description: "Organic content creation, brand activations, influencer networking, and digital narratives that hook audiences and build community.",
    details: ["Social Media Strategy", "Content Calendars", "Aesthetic Videography", "Engagement Campaigns"]
  },
  {
    id: "05",
    title: "High-Yield Lead Generation",
    description: "Designing end-to-end inbound marketing pipelines and automated sales funnels to convert cold traffic into premium corporate clients.",
    details: ["Funnel Architecture", "Conversion Landing Pages", "Email Sequencing", "Lead Attribution"]
  },
  {
    id: "06",
    title: "Bespoke Graphic Design",
    description: "High-end corporate graphic design, creative marketing assets, premium presentation decks, packaging design, and visual mockups.",
    details: ["Brand Collaterals", "Presentation Deck Systems", "Package Modeling", "Digital Illustrating"]
  },
  {
    id: "07",
    title: "Marketing Automation & CRM",
    description: "Setting up smart workflows, CRM integration, client automated triggers, and email sequences to streamline marketing workflows.",
    details: ["Hubspot & CRM Setup", "Sales Flow Automations", "Customer Lifecycle Emails", "Pipeline Tracking"]
  },
  {
    id: "08",
    title: "Business Growth & Advisory",
    description: "Strategic business advice, product positioning, digital transition consulting, and analytics reviews to identify growth channels.",
    details: ["Growth Strategy", "Competitor Analytics", "Product Market Fit", "Data Attribution Logs"]
  }
];

export const PORTFOLIO_ITEMS = [
  {
    id: "01",
    title: "Aetheria Luxury",
    category: "Branding / Web Design",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    color: "#E2D4C9" // Champagne accent bg
  },
  {
    id: "02",
    title: "Apex FinTech",
    category: "Product / Web Development",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    color: "#D0E1FD" // Royal blue accent bg
  },
  {
    id: "03",
    title: "Solitude Spaces",
    category: "Architecture / Identity",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    color: "#F3F1EC" // Neutral warm white bg
  },
  {
    id: "04",
    title: "Nova Cyber",
    category: "Creative Campaign",
    image: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=800&q=80",
    color: "#E5E7EB" // Soft gray bg
  }
];

export const STATS = [
  { value: 12, suffix: "+", label: "Awwwards & Honors" },
  { value: 150, suffix: "+", label: "Projects Completed" },
  { value: 8, suffix: "M", label: "Active User Reach" },
  { value: 24, suffix: "/7", label: "Support & Strategy" }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discovery",
    description: "Deep dive into target markets, competitor layouts, goals, and technical scopes."
  },
  {
    step: "02",
    title: "Ideation",
    description: "Wireframes, visual moodboards, animation concepts, and interaction flowcharts."
  },
  {
    step: "03",
    title: "Design",
    description: "Hi-fi mockups incorporating grid systems, bespoke typography, and micro-interactions."
  },
  {
    step: "04",
    title: "Development",
    description: "Pixel-perfect React + Framer Motion translation, optimizing assets and performance for 60fps."
  }
];

export const TESTIMONIALS = [
  {
    quote: "Working with Vigyapan360 redefined our digital footprint. The transition animations, performance, and attention to visual details are absolute world-class.",
    author: "Elena Rostova",
    role: "Founder, Aetheria Group"
  },
  {
    quote: "Their creative development process is highly structured yet extremely imaginative. The custom layout they designed boosted our digital engagement by 40%.",
    author: "Marc Henderson",
    role: "VP Design, Apex FinTech"
  },
  {
    quote: "Outstanding speed, modular code architecture, and a gorgeous modern aesthetic. They truly operate at the intersection of design and art.",
    author: "Sophia Vance",
    role: "Director of Product, Solitude Spaces"
  }
];

export const FAQS = [
  {
    question: "Do you build custom web animations from scratch?",
    answer: "Yes, we build tailor-made CSS, Framer Motion, and GSAP animations suited for each project's narrative, ensuring they are GPU-accelerated and responsive."
  },
  {
    question: "How is the performance of highly animated pages managed?",
    answer: "We focus on rendering lifecycle optimizations, lazy loading heavy assets, using hardware-accelerated transforms (transform and opacity only), and limiting repaints."
  },
  {
    question: "Can we easily update the copywriting and assets later?",
    answer: "Absolutely. The frontend codebase is built with modular sections drawing content from centralized constants. Editing copies is as simple as updating a configuration object."
  },
  {
    question: "What web frameworks do you support?",
    answer: "We specialize in modern frontend stacks, primarily using React, Vite, Next.js, and TypeScript, combined with Tailwind CSS for scalable responsive styling."
  }
];
