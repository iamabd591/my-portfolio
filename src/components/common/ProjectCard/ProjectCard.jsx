import { FaReact, FaBootstrap, FaNodeJs } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import LazyImage from "../LazyImage";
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

const ProjectCard = ({ project }) => {
  const { id, title, company, thumbnail, technologies, type } = project;
  const navigate = useNavigate();

  return (
    <motion.div
      className="
      group relative bg-[#1b1b1b] rounded-xl overflow-hidden transition-all ease-in-out duration-500 border border-white/10 cursor-pointer"
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.06 }}
    >
      <div className="relative w-full h-56 overflow-hidden">
        <LazyImage
          className="transition-transform duration-500 group-hover:scale-110"
          src={thumbnail}
          alt={title}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      </div>

      <div className="p-5 flex flex-col gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="font-semibold bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            {company} • {type}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-2">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-primary/20 px-3 py-1.5 rounded-md backdrop-blur-sm border border-white/10 hover:bg-white/10 transition"
            >
              {techIcons[tech] || (
                <span className="text-xs text-gray-400">{tech}</span>
              )}
              <span className="text-xs text-gray-300 font-medium">{tech}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate(`/project/${id}`)}
          className="mt-4 w-fit text-sm font-semibold bg-sky-400/20 text-sky-400 flex justify-between items-center gap-x-3 p-3 rounded-3xl cursor-pointer"
        >
          View Details <FaArrowRightLong className="text-sm" />
        </button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
