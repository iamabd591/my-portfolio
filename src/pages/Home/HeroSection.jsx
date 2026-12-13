import { CONTACT_LINKS, PROFILE, SITE_COPY } from "@/lib/aboutContent";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import SkillsMarquee from "@/components/common/SkillsMarquee";
import { createElement } from "react";

const socials = [
  { href: PROFILE.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: PROFILE.socials.github, label: "GitHub", icon: FaGithub },
  { href: CONTACT_LINKS.email, label: "Email", icon: FaEnvelope },
];

const HeroSection = () => {
  return (
    <section className="flex w-full flex-col">
      <div className="page-wrap grid grid-cols-1 items-center gap-16 pt-8 pb-10 sm:pt-10 sm:pb-12 lg:grid-cols-2 lg:gap-28 xl:gap-32">
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="space-y-3">
            <p className="type-body text-muted">{SITE_COPY.greeting}</p>
            <h1 className="type-hero leading-[1.05] text-foreground">
              {PROFILE.role[0]}
              <br />
              {PROFILE.role[1]}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {socials.map(({ href, label, icon }) => {
              const isEmail = href.startsWith("mailto:");
              return (
                <a
                  {...(!isEmail && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-foreground text-background transition-opacity hover:opacity-80"
                  aria-label={label}
                  href={href}
                  key={label}
                >
                  {createElement(icon, { className: "text-xl" })}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex min-w-0 lg:items-center">
          <p className="type-body w-full text-muted">
            {SITE_COPY.heroSummary.before}
            <span className="text-secondary">{SITE_COPY.heroSummary.accent}</span>
            {SITE_COPY.heroSummary.after}
          </p>
        </div>
      </div>

      <SkillsMarquee />
    </section>
  );
};

export default HeroSection;
