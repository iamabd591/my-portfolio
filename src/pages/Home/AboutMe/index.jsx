import { slideLeft, slideRight, viewport } from "@/lib/animations";
import AboutInfoGrid from "@/pages/Home/AboutMe/AboutInfoGrid";
import AboutPortrait from "@/pages/Home/AboutMe/AboutPortrait";
import AboutTabs from "@/pages/Home/AboutMe/AboutTabs";
import { AnimatePresence } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import { techIcons } from "@/lib/techIcons";
import { MotionDiv } from "@/lib/motion";
import { useState } from "react";
import {
  ABOUT_EDUCATION,
  ABOUT_SKILLS,
  ABOUT_INFO,
  ABOUT_TABS,
  ABOUT_BIO,
  PROFILE,
} from "@/lib/aboutContent";

const tabPanelMotion = {
  transition: { duration: 0.28, ease: "easeOut" },
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const renderTabPanel = (activeId) => {
  switch (activeId) {
    case "education":
      return (
        <ul className="space-y-5">
          {ABOUT_EDUCATION.map((item) => (
            <li key={item.title} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <span className="text-xs text-muted sm:text-sm">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-200">{item.place}</p>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>
      );
    case "skills":
      return (
        <div className="flex flex-wrap gap-3">
          {ABOUT_SKILLS.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground"
            >
              {techIcons[skill]}
              {skill}
            </span>
          ))}
        </div>
      );
    case "biography":
    default:
      return (
        <div className="space-y-8">
          <p className="text-justify text-sm leading-relaxed text-muted sm:text-base">
            {ABOUT_BIO.beforeName}
            <span className="font-semibold text-foreground">
              {ABOUT_BIO.name}
            </span>
            {ABOUT_BIO.afterName}
          </p>
          <AboutInfoGrid items={ABOUT_INFO} />
        </div>
      );
  }
};

const AboutMe = () => {
  const [activeTab, setActiveTab] = useState(ABOUT_TABS[0].id);

  return (
    <section id="about" className="w-full bg-background py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-2 lg:gap-28 xl:gap-32 lg:px-20 xl:px-28">
        <MotionDiv
          className="flex flex-col gap-6 sm:gap-8"
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-200/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {PROFILE.badge}
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {PROFILE.heading}
            </h2>
          </div>

          <AboutTabs
            tabs={ABOUT_TABS}
            activeId={activeTab}
            onChange={setActiveTab}
          />

          <div className="relative min-h-32">
            <AnimatePresence mode="wait">
              <MotionDiv key={activeTab} {...tabPanelMotion}>
                {renderTabPanel(activeTab)}
              </MotionDiv>
            </AnimatePresence>
          </div>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-200 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Download My CV
            <FaDownload className="text-sm" />
          </a>
        </MotionDiv>

        <MotionDiv
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <AboutPortrait
            image={PROFILE.profileImage}
            alt={PROFILE.name}
            years={PROFILE.years}
            yearsLabel={PROFILE.yearsLabel}
          />
        </MotionDiv>
      </div>
    </section>
  );
};

export default AboutMe;
