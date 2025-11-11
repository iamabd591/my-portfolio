import { motion } from "framer-motion";
import { FaReact, FaBootstrap, FaNodeJs } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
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
      className="group relative bg-[#1b1b1b] rounded-xl overflow-hidden border border-white/10 cursor-pointer h-full flex flex-col"
      whileHover={{ y: -8, borderColor: "rgba(200, 19, 162, 0.4)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="relative w-full h-56 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <LazyImage
            className=""
            src={thumbnail}
            alt={title}
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80" />
      </div>

      <div className="p-5 flex flex-col gap-3 flex-grow">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="font-semibold bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            {company} • {type}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-2">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              className="flex items-center gap-2 bg-primary/20 px-3 py-1.5 rounded-md backdrop-blur-sm border border-white/10"
              whileHover={{ 
                scale: 1.05, 
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderColor: "rgba(200, 19, 162, 0.3)"
              }}
              transition={{ duration: 0.2 }}
            >
              {techIcons[tech] || (
                <span className="text-xs text-gray-400">{tech}</span>
              )}
              <span className="text-xs text-gray-300 font-medium">{tech}</span>
            </motion.div>
          ))}
        </div>

        <motion.button
          onClick={() => navigate(`/project/${id}`)}
          className="mt-auto pt-4 w-fit text-sm font-semibold bg-sky-400/20 text-sky-400 flex justify-between items-center gap-x-3 p-3 rounded-3xl cursor-pointer"
          whileHover={{ 
            scale: 1.05,
            backgroundColor: "rgba(56, 189, 248, 0.3)"
          }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          View Details 
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FaArrowRightLong className="text-sm" />
          </motion.span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
