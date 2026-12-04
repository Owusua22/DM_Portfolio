import type {
  ContactMethodItem,
  SkillItem,
  TestimonialItem,
  TimelineItem,
} from "@/lib/types";

// ============================================================================
//  Site-Wide Hardcoded Configuration
//  Edit any of the values below to update links, bio details, resume entries,
//  skills, testimonials, or contact details across the entire portfolio.
// ============================================================================

export const SITE_CONFIG = {
  name: "Sarah Nkansah",
  tagline: "Digital Marketer",
  role: "Digital Marketing Consultant",
  siteUrl: "https://sarahnkansah.com",
  email: "nanaowusua1996@gmail.com",
  whatsappDisplay: "+233 54 411 1246",
  whatsappUrl: "https://wa.me/233544111246",
  location: "Ghana (GMT / UTC+0)",
  calendlyUrl: "https://calendly.com/nanaowusua1996",
  cvUrl:
    "https://docs.google.com/document/d/1Pmcbvd40JZOOOif5ZDMEN1pvnzQQ4RLF/edit?usp=sharing&ouid=107535406430937442471&rtpof=true&sd=true",
  linkedinUrl: "https://www.linkedin.com/in/sarah-nkansah",
  heroImage: "/assets/img/profile/sarah.jpeg",
  aboutImage: "/assets/img/profile/sarah_about.png",
  logo: "/sn_logo.png",
} as const;

export const HERO_STATS = [
  { number: "2+", label: "Years Experience" },
  { number: "10+", label: "Projects Delivered" },
  { number: "5+", label: "Happy Clients" },
];

export const SKILLS: SkillItem[] = [
  {
    name: "SEO",
    description:
      "Keyword research, technical SEO, on-page optimization, and search visibility.",
    value: 90,
    icon: "seo",
    color: "#f97316",
    delay: 0,
  },
  {
    name: "Content Strategy",
    description:
      "Content plans aligned with audience needs, search intent, and business goals.",
    value: 90,
    icon: "content",
    color: "#8b5cf6",
    delay: 100,
  },
  {
    name: "Social Media",
    description:
      "Audience-focused strategies that build reach, engagement, and brand trust.",
    value: 85,
    icon: "social",
    color: "#ec4899",
    delay: 200,
  },
  {
    name: "Analytics",
    description:
      "Turning campaign data into clear insights, decisions, and opportunities.",
    value: 85,
    icon: "analytics",
    color: "#0ea5e9",
    delay: 300,
  },
  {
    name: "Campaign Strategy",
    description:
      "Targeted campaigns built around clear audiences and measurable outcomes.",
    value: 85,
    icon: "campaign",
    color: "#14b8a6",
    delay: 400,
  },
  {
    name: "Audience Research",
    description:
      "Understanding audience behaviour, interests, needs, and pain points.",
    value: 90,
    icon: "audience",
    color: "#eab308",
    delay: 500,
  },
  {
    name: "Conversion Strategy",
    description:
      "Improving customer journeys to turn attention and interest into action.",
    value: 80,
    icon: "conversion",
    color: "#ef4444",
    delay: 600,
  },
  {
    name: "Digital Strategy",
    description:
      "Connecting channels, content, and business goals into growth strategies.",
    value: 90,
    icon: "strategy",
    color: "#2563eb",
    delay: 700,
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    company: "Generation Ghana",
    period: "May 2026 – Present",
    position: "Digital Marketing Bootcamp Trainee",
    description:
      "Gaining hands-on experience in SEO, content strategy, social media and campaign planning through practical projects and real client briefs.",
    achievements: [
      "Conducted keyword research and SEO audits to identify content opportunities, technical issues and areas for improving online visibility.",
      "Developed practical content strategies and content calendars based on audience needs, search intent and business goals.",
      "Created an SEO audit for an e-commerce business, reviewing keywords, titles, meta descriptions, headings, image optimisation and internal linking.",
      "Worked with a team to develop and present digital campaign strategies, turning research and audience insights into practical marketing ideas.",
    ],
    delay: "200",
  },
  {
    company: "Wemomprenuer",
    period: "2023 – Present",
    position: "Social Media Manager",
    description:
      "Manage the brand's social media presence by planning content, creating engaging posts and helping maintain a consistent online presence.",
    achievements: [
      "Created and managed content calendars to keep the brand's social media activity consistent and relevant.",
      "Developed social media content around audience interests, brand messaging and key business objectives.",
      "Used platform insights and engagement data to understand what content resonated with the audience and adjust future content accordingly.",
      "Supported campaign planning and promotional activities by combining creative content with practical audience-focused strategies.",
    ],
    delay: "300",
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    company: "Generation Ghana",
    period: "May 2026 – Present",
    position: "Digital Marketing Bootcamp",
    description:
      "Practical training focused on SEO, content strategy, social media marketing, analytics, audience research, and digital campaign planning.",
    delay: "200",
  },
  {
    company: "ALX",
    period: "2024",
    position: "AI Career Essentials",
    description:
      "Developed practical knowledge of artificial intelligence, digital productivity, problem-solving, and future-ready workplace skills.",
    delay: "300",
  },
  {
    company: "Google / Coursera",
    period: "2024",
    position: "Google Ads",
    description:
      "Training in search advertising, campaign structure, keyword targeting, ad creation, and performance optimization.",
    delay: "300",
  },
  {
    company: "Accra Technical University",
    period: "2023 – 2024",
    position: "Bachelor of Technology in Secretaryship and Management Studies",
    description:
      "Advanced studies in management, communication, administration, business operations, and organizational support.",
    delay: "400",
  },
  {
    company: "Accra Technical University",
    period: "2019 – 2023",
    position: "Bilingual Secretaryship and Management Studies",
    description:
      "Built a strong foundation in business communication, office administration, professional writing, and management support.",
    delay: "500",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    title: "Creative, Professional, and Easy to Work With",
    text: "Working with Sarah was an exceptional experience. She took the time to understand our brand, target audience, and business goals to deliver data-backed digital campaigns that fit our needs perfectly. Her attention to detail and clear communication made the entire process seamless and highly profitable.",
    image: "/assets/img/person/peron5.jpg",
    name: "Mary Dickson",
    role: "CEO, Wemomprenuers",
  },
  {
    title: "Talented, Reliable, and Full of Great Ideas",
    text: "I highly recommend Sarah for any performance marketing campaign. She brought our digital ideas to life while contributing invaluable analytical insights to optimize our search rankings and client acquisition pathways. She is incredibly responsive, creative, and results-driven.",
    image: "/assets/img/person/Josh.png",
    name: "Joshua Fordjour",
    role: "CEO, Cell7 A.I",
  },
];

export const CONTACT_METHODS: ContactMethodItem[] = [
  {
    icon: "bi-envelope-at",
    label: "Email Me",
    value: SITE_CONFIG.email,
    href: `mailto:${SITE_CONFIG.email}`,
    badge: "Fastest response",
  },
  {
    icon: "bi-whatsapp",
    label: "WhatsApp",
    value: SITE_CONFIG.whatsappDisplay,
    href: SITE_CONFIG.whatsappUrl,
    badge: "Chat directly",
  },
  {
    icon: "bi-geo-alt",
    label: "Location",
    value: SITE_CONFIG.location,
    href: null,
    badge: "Remote worldwide",
  },
];
