import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import SkillsMarquee from "@/components/common/SkillsMarquee";
import { createElement } from "react";

const socials = [
  { href: "https://github.com/iamabd591", label: "GitHub", icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/abdul-hanan-butt/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "mailto:buttabdulhannan708@gmail.com",
    icon: FaEnvelope,
    label: "Email",
  },
];

const HeroSection = () => {
  return (
    <section className="flex w-full flex-col">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12 lg:grid-cols-2 lg:gap-28 xl:gap-32 lg:px-20 xl:px-28">
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="space-y-3">
            <p className="text-base text-muted sm:text-lg">
              Hi, I&apos;m Abdul Hanan
            </p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Software
              <br />
              Developer
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {socials.map(({ href, label, icon }) => {
              const isEmail = href.startsWith("mailto:");
              return (
                <a
                  key={label}
                  href={href}
                  {...(!isEmail && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#1a1a1a] text-white transition-opacity hover:opacity-80"
                >
                  {createElement(icon, { className: "text-xl" })}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex lg:items-center">
          <p className="text-lg text-muted sm:text-xl md:text-2xl">
            Transforming ideas into interactive and seamless digital experiences
            with cutting-edge{" "}
            <span className="text-secondary">development</span> technologies.
          </p>
        </div>
      </div>

      <SkillsMarquee />
    </section>
  );
};

export default HeroSection;
