import resumePdf from "@/assets/Doc/abdul_hanan_cv.pdf";
import profileImage from "@/assets/images/profile.jpg";

export const PROFILE = {
  heading: "Crafting Digital Excellence",
  email: "buttabdulhannan708@gmail.com",
  phoneDisplay: "+92 (311) 448-2591",
  yearsLabel: "Years of Experience",
  role: ["Software", "Developer"],
  location: "Lahore, Pakistan",
  nationality: "Pakistani",
  freelance: "Available",
  phone: "+923114482591",
  resumeUrl: resumePdf,
  name: "Abdul Hanan",
  handle: "iamabd591",
  badge: "About Me",
  profileImage,
  years: "3+",
  socials: {
    linkedin: "https://www.linkedin.com/in/abdul-hanan-butt/",
    instagram: "https://www.instagram.com/iamabd591/",
    facebook: "https://www.facebook.com/iamabd591",
    github: "https://github.com/iamabd591",
  },
};

const whatsappNumber = PROFILE.phone.replace(/\D/g, "");

export const CONTACT_LINKS = {
  whatsapp: `https://wa.me/${whatsappNumber}`,
  email: `mailto:${PROFILE.email}`,
  phone: `tel:${PROFILE.phone}`,
  whatsappWith: (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
};

export const SOCIAL_ACCOUNTS = [
  { id: "instagram", label: "Instagram", href: PROFILE.socials.instagram },
  { id: "facebook", label: "Facebook", href: PROFILE.socials.facebook },
  { id: "linkedin", label: "LinkedIn", href: PROFILE.socials.linkedin },
  { id: "whatsapp", label: "WhatsApp", href: CONTACT_LINKS.whatsapp },
  { id: "github", label: "GitHub", href: PROFILE.socials.github },
];

export const SITE_COPY = {
  pageTitle: `${PROFILE.name} - Portfolio | ${PROFILE.handle}`,
  greeting: `Hi, I'm ${PROFILE.name}`,
  heroSummary: {
    before:
      "Transforming ideas into interactive and seamless digital experiences with cutting-edge ",
    accent: "development",
    after: " technologies.",
  },
  footerBio:
    "Software Developer passionate about creating beautiful, functional mobile and web experiences.",
  projectsIntro:
    "Over the years, I've partnered with startups of all sizes and various stages to create some truly unique products. Here are a few that I feel were the most challenging yet rewarding.",
  contactTitle: {
    before: "Have projects in mind? Let's work ",
    accent: "together",
  },
  contactBody:
    "Have a project in mind? Looking to partner or work together? Reach out through the form and I'll get back to you within 24 hours.",
  contactWhatsappGreeting: `Hello ${PROFILE.name},`,
  contactSubmit: "Send via WhatsApp",
  contactFormTitle: "Get In Touch",
  haveProject: {
    body: "Tell me about your product idea. I help teams ship polished Flutter, React Native, and React experiences — from MVP to production.",
    message: `Hi ${PROFILE.name}! I'd like to discuss a project with you.`,
    hint: "Quick reply within hours",
    action: "Chat on WhatsApp",
    lead: "Ready to build",
    rest: "something ",
    accent: "great?",
  },
};

export const ABOUT_TABS = [
  { id: "biography", label: "Biography" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
];

export const ABOUT_INFO = [
  { label: "Nationality", value: PROFILE.nationality },
  { label: "Freelance", value: PROFILE.freelance },
  { label: "Email", value: PROFILE.email },
  { label: "Name", value: PROFILE.name },
];

export const ABOUT_BIO = {
  afterName:
    ", a Software Developer with 3 years of experience building scalable mobile and web applications using Flutter, React Native, and React. Skilled in Supabase, backend development, and AI-powered tools like Cursor and Claude, with a focus on clean code, performance, and exceptional user experiences.",
  name: PROFILE.name,
  beforeName: "I'm ",
};

export const ABOUT_EDUCATION = [
  {
    detail:
      "Focused on software engineering fundamentals, web technologies, and application development.",
    title: "Bachelor's in Computer Science",
    period: "2020 - 2024",
    place: "Pakistan",
  },
];

/** Keys aligned with `techIcons` where possible */
export const ABOUT_SKILLS = [
  "Tailwind CSS",
  "React Native",
  "TypeScript",
  "PostgreSQL",
  "Express.js",
  "React.js",
  "Supabase",
  "Redux.js",
  "Next.js",
  "Node.js",
  "Flutter",
];
