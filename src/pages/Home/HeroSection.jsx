import SkillsMarquee from "../../components/common/SkillsMarquee";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const socials = [
  { href: "https://github.com/iamabd591", label: "GitHub", icon: FaGithub },
  {
    href: "https://www.linkedin.com/in/abdul-hanan-butt/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "mailto:buttabdulhannan708@gmail.com",
    label: "Email",
    icon: FaEnvelope,
  },
];

const HeroSection = () => {
  return (
    <section className="flex w-full flex-col">
      <div className="px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-12 lg:px-20 xl:px-28">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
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
              {socials.map(({ href, label, icon: Icon }) => {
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
                    <Icon className="text-xl" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="flex md:items-center">
            <p className="max-w-md text-xl sm:text-2xl md:text-3xl">
              Transforming ideas into interactive and seamless digital
              experiences with cutting-edge{" "}
              <span className="text-[#a78bfa]">development</span> technologies.
            </p>
          </div>
        </div>
      </div>

      <SkillsMarquee />
    </section>
  );
};

export default HeroSection;
