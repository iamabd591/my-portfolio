import { FaReact, FaBootstrap, FaNodeJs } from "react-icons/fa";
import {
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiExpress,
  SiRedux,
} from "react-icons/si";

export const techIcons = {
  "Next.js": <SiNextdotjs className="text-black dark:text-white" />,
  "Tailwind CSS": <SiTailwindcss className="text-sky-500" />,
  TypeScript: <SiTypescript className="text-blue-500" />,
  Bootstrap: <FaBootstrap className="text-indigo-500" />,
  "Express.js": <SiExpress className="text-gray-600" />,
  "Redux.js": <SiRedux className="text-purple-500" />,
  "Node.js": <FaNodeJs className="text-green-500" />,
  "React.js": <FaReact className="text-sky-400" />,
};
