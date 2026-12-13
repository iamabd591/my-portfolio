import { TbBrandReactNative } from "react-icons/tb";
import { useTheme } from "@/context/useTheme";
import Marquee from "react-fast-marquee";
import { createElement } from "react";
import {
  SiTailwindcss,
  SiPostgresql,
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiNodedotjs,
  SiSupabase,
  SiFlutter,
  SiExpress,
  SiHtml5,
  SiReact,
} from "react-icons/si";

const skills = [
  { name: "React Native", icon: TbBrandReactNative, color: "text-[#61DAFB]" },
  { name: "Tailwindcss", icon: SiTailwindcss, color: "text-[#38BDF8]" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "text-[#4169E1]" },
  { name: "TypeScript", icon: SiTypescript, color: "text-[#3178C6]" },
  { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
  { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" },
  { name: "Nodejs", icon: SiNodedotjs, color: "text-[#5FA04E]" },
  { name: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
  { name: "Next", icon: SiNextdotjs, color: "text-foreground" },
  { name: "HTML5", icon: SiHtml5, color: "text-[#E34F26]" },
  { name: "React", icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Express", icon: SiExpress, color: "text-muted" },
];

const SkillsMarquee = () => {
  const { theme } = useTheme();
  const gradientColor = theme === "light" ? "#f5f5f7" : "#101010";

  return (
    <div className="mx-auto w-full max-w-6xl px-6 pb-6 pt-6 opacity-80 sm:px-10 lg:px-20 xl:px-28">
      <div className="w-full overflow-hidden">
        <Marquee
          speed={40}
          gradient
          gradientColor={gradientColor}
          gradientWidth={80}
          pauseOnHover
        >
          {skills.map(({ name, icon, color }) => (
            <div
              key={name}
              className="mx-10 flex shrink-0 items-center gap-3 sm:mx-14"
            >
              {createElement(icon, {
                className: `text-2xl sm:text-3xl ${color}`,
                "aria-hidden": true,
              })}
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
