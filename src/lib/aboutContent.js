import resumePdf from "@/assets/Doc/abdul_hanan_cv.pdf";
import profileImage from "@/assets/images/profile.jpg";

export const PROFILE = {
  heading: "Crafting Digital Excellence",
  email: "buttabdulhannan708@gmail.com",
  yearsLabel: "Years of Experience",
  nationality: "Pakistani",
  freelance: "Available",
  resumeUrl: resumePdf,
  name: "Abdul Hanan",
  badge: "About Me",
  profileImage,
  years: "3+",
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
    ", a Software Developer with 3 years of experience building scalable, high-performance mobile and web applications using Flutter, React Native, and React. I work with Supabase for backend, auth, and real-time features, and I focus on clean code, strong UX, and reliable end-to-end delivery.",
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
