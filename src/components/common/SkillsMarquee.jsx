import { TbBrandReactNative } from "react-icons/tb";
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
  return (
    <div className="page-wrap overflow-hidden pb-6 pt-6 opacity-80">
      <div className="w-full overflow-hidden">
        <Marquee
          gradientColor="var(--theme-background)"
          gradientWidth={80}
          pauseOnHover
          speed={40}
          gradient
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
