import resumePdf from "../assets/Doc/abdul_hanan_cv.pdf";
import profileImage from "../assets/images/profile.jpg";

export const PROFILE = {
  name: "Abdul Hanan",
  nationality: "Pakistani",
  email: "buttabdulhannan708@gmail.com",
  freelance: "Available",
  years: "3+",
  yearsLabel: "Years of Experience",
  heading: "Crafting Digital Excellence",
  badge: "About Me",
  resumeUrl: resumePdf,
  profileImage,
};

export const ABOUT_TABS = [
  { id: "biography", label: "Biography" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
];

export const ABOUT_INFO = [
  { label: "Name", value: PROFILE.name },
  { label: "Nationality", value: PROFILE.nationality },
  { label: "Email", value: PROFILE.email },
  { label: "Freelance", value: PROFILE.freelance },
];

export const ABOUT_BIO = {
  beforeName: "I'm ",
  name: PROFILE.name,
  afterName:
    ", a Software Developer with 3 years of experience building scalable, high-performance mobile and web applications using Flutter, React Native, and React. I work with Supabase for backend, auth, and real-time features, and I focus on clean code, strong UX, and reliable end-to-end delivery.",
};

export const ABOUT_EDUCATION = [
  {
    title: "Bachelor's in Computer Science",
    place: "Pakistan",
    period: "2020 - 2024",
    detail:
      "Focused on software engineering fundamentals, web technologies, and application development.",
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
