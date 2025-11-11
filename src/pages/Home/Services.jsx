import { SlScreenDesktop, SlScreenSmartphone } from "react-icons/sl";
import { AiOutlineFundProjectionScreen } from "react-icons/ai";
import ServiceCard from "../../components/ServiceCard";

function Services() {
  const services = [
    {
      id: 1,
      title: "Web Development",
      icon: <SlScreenDesktop className="text-4xl text-[#c813a2]" />,
      description:
        "Building fast, scalable, and responsive web applications using React.js and modern frontend technologies. I focus on clean architecture, performance optimization, and maintainable codebases for long-term growth.",
    },
    {
      id: 2,
      title: "Mobile Development",
      icon: <SlScreenSmartphone className="text-4xl text-[#c813a2]" />,
      description:
        "Developing high-performance cross-platform mobile apps with React Native, delivering native-like experiences for both iOS and Android while maintaining a single, efficient codebase.",
    },
    {
      id: 3,
      title: "SEO",
      icon: (
        <AiOutlineFundProjectionScreen className="text-4xl text-[#c813a2]" />
      ),
      description:
        "Optimizing websites for maximum visibility and performance across search engines through clean code, improved site speed, and SEO-friendly architecture that enhances user engagement and conversions.",
    },
  ];

  return (
    <section
      className="w-full h-full bg-primary flex flex-col justify-center items-center py-20 px-6"
      id="services"
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Look at my{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Services
          </span>
        </h1>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          If you're looking for someone who can help you build a strong digital
          presence,
          <br className="hidden md:block" /> you're in the right place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl w-full">
        {services.map((service, index) => (
          <div key={service.id}>
            <ServiceCard
              description={service.description}
              title={service.title}
              icon={service.icon}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
