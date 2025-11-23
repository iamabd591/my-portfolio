import { slideUp, staggerContainer, viewport } from "../../lib/animations";
import { SlScreenDesktop, SlScreenSmartphone } from "react-icons/sl";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import ServiceCard from "../../components/ServiceCard";
import { motion } from "framer-motion";

function Services() {
  const services = [
    {
      description:
        "Using React.js and modern frontend technologies, create web applications that are responsive, scalable, and quick. For long-term growth, I place a high priority on stable codebases, clean architecture, and performance optimization.",
      icon: <SlScreenDesktop className="text-4xl text-[#c813a2]" />,
      title: "Web Development",
      id: 1,
    },
    {
      description:
        "Using React Native to create high-performance cross-platform mobile apps that provide native-like experiences on iOS and Android while keeping a single, effective codebase.",
      icon: <SlScreenSmartphone className="text-4xl text-[#c813a2]" />,
      title: "Mobile Development",
      id: 2,
    },
    {
      description:
        "Ensuring strong visibility and performance across search engines through clean code, on-page and off-page and technical SEO. Focused on building quality backlinks, improving site speed, and creating SEO-friendly site structures that boost user engagement and conversions.",
      icon: (
        <AiOutlineFundProjectionScreen className="text-4xl text-[#c813a2]" />
      ),
      title: "SEO",
      id: 3,
    },
  ];

  return (
    <section
      className="w-full h-full bg-primary flex flex-col justify-center items-center py-20 px-6"
      id="services"
    >
      <motion.div
        className="text-center mb-16"
        whileInView="visible"
        viewport={viewport}
        variants={slideUp}
        initial="hidden"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Look at my{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Services
          </span>
        </h1>
        <p className="text-gray-200 text-base md:text-xl leading-relaxed">
          If you're looking for someone who can help you build a strong digital
          presence,
          <br className="hidden md:block" /> you're in the right place.
        </p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full"
        variants={staggerContainer}
        whileInView="visible"
        viewport={viewport}
        initial="hidden"
      >
        {services.map((service) => (
          <motion.div key={service.id} variants={slideUp}>
            <ServiceCard
              description={service.description}
              title={service.title}
              icon={service.icon}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Services;
