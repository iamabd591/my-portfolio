import { BsChatDots } from "react-icons/bs";
import { FaReact, FaBootstrap, FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiTailwindcss,
  SiTypescript,
  SiReactquery,
  SiNextdotjs,
  SiSupabase,
  SiExpress,
  SiRedux,
  SiPostgresql,
} from "react-icons/si";

export const techIcons = {
  "Next.js": <SiNextdotjs className="text-black dark:text-white" />,
  "React Native": <TbBrandReactNative className="text-sky-500" />,
  "TanStack Query": <SiReactquery className="text-red-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-500" />,
  "GetStream.io": <BsChatDots className="text-blue-400" />,
  TypeScript: <SiTypescript className="text-blue-500" />,
  Supabase: <SiSupabase className="text-emerald-500" />,
  PostgreSQL: <SiPostgresql className="text-blue-600" />,
  Bootstrap: <FaBootstrap className="text-indigo-500" />,
  "Express.js": <SiExpress className="text-gray-600" />,
  "Redux.js": <SiRedux className="text-purple-500" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "React.js": <FaReact className="text-sky-400" />,
};
