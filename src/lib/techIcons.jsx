import { FaReact, FaBootstrap, FaNodeJs } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiTailwindcss,
  SiTypescript,
  SiReactquery,
  SiPostgresql,
  SiNextdotjs,
  SiStreamlit,
  SiSupabase,
  SiFlutter,
  SiExpress,
  SiRedux,
} from "react-icons/si";

export const techIcons = {
  "Next.js": <SiNextdotjs className="text-foreground" />,
  "React Native": <TbBrandReactNative className="text-sky-500" />,
  "Flutter": <SiFlutter className="text-blue-500" />,
  "TanStack Query": <SiReactquery className="text-red-500" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-500" />,
  "GetStream.io": <SiStreamlit className="text-blue-400" />,
  TypeScript: <SiTypescript className="text-blue-500" />,
  Supabase: <SiSupabase className="text-emerald-500" />,
  PostgreSQL: <SiPostgresql className="text-blue-600" />,
  Bootstrap: <FaBootstrap className="text-indigo-500" />,
  "Express.js": <SiExpress className="text-muted" />,
  "Redux.js": <SiRedux className="text-purple-500" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "React.js": <FaReact className="text-sky-400" />,
};
