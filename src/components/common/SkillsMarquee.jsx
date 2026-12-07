import Marquee from "react-fast-marquee";
import { useTheme } from "../../context/ThemeContext";
import { TbBrandReactNative } from "react-icons/tb";
import {
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiFlutter,
  SiHtml5,
  SiReact,
  SiJavascript,
  SiExpress,
  SiPostgresql,
  SiSupabase,
} from "react-icons/si";

const skills = [
  { name: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
  { name: "React Native", icon: TbBrandReactNative, color: "text-[#61DAFB]" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "Tailwindcss", icon: SiTailwindcss, color: "text-[#38BDF8]" },
  { name: "Next", icon: SiNextdotjs, color: "text-foreground" },
  { name: "Nodejs", icon: SiNodedotjs, color: "text-[#5FA04E]" },
  { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
  { name: "Express", icon: SiExpress, color: "text-muted" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
];

const SkillsMarquee = () => {
  const { theme } = useTheme();
  const gradientColor = theme === "light" ? "#f5f5f7" : "#101010";

  return (
    <div className="w-full px-6 pb-6 pt-6 opacity-80 sm:px-10 lg:px-20 xl:px-28">
      <div className="mx-auto w-full max-w-6xl overflow-hidden">
        <Marquee
          speed={40}
          gradient
          gradientColor={gradientColor}
          gradientWidth={80}
          pauseOnHover
        >
          {skills.map(({ name, icon: Icon, color }) => (
            <div
              key={name}
              className="mx-10 flex shrink-0 items-center gap-3 sm:mx-14"
            >
              <Icon className={`text-2xl sm:text-3xl ${color}`} aria-hidden />
              <span className="whitespace-nowrap text-base font-medium text-muted sm:text-lg">
                {name}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default SkillsMarquee;
