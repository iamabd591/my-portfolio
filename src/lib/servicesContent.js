import { HiOutlineDesktopComputer, HiOutlineDeviceMobile } from "react-icons/hi";
import { TbVectorBezierCircle } from "react-icons/tb";

export const SERVICES_HEADING = "What I do?";

export const SERVICES = [
  {
    id: "web",
    title: "Web Development",
    icon: HiOutlineDesktopComputer,
    description:
      "Using React.js and modern frontend technologies, create web applications that are responsive, scalable, and quick. For long-term growth, I place a high priority on stable codebases, clean architecture, and performance optimization.",
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: HiOutlineDeviceMobile,
    description:
      "Building high-performance cross-platform mobile apps with Flutter and React Native that deliver native-like experiences on iOS and Android while keeping a single, effective codebase.",
  },
  {
    id: "uiux",
    title: "UI/UX Design & Prototyping",
    icon: TbVectorBezierCircle,
    description:
      "Designing clean, intuitive interfaces and interactive prototypes focused on usability, visual hierarchy, and seamless user flows — from wireframes to polished product UI.",
  },
];
