import MsgButton from "../../components/common/MsgButton";
import LazyImage from "../../components/common/LazyImage";
import profile from "../../assets/images/profile.jpg";

const HeroSection = () => {

  return (
    <section className="flex flex-col lg:flex-row justify-center items-center w-full min-h-full px-6 lg:px-10 gap-8">
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-start text-left gap-5">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold capitalize bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent leading-tight">
          React Developer
        </h1>

        <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-semibold leading-snug capitalize">
          building seamless <br /> web & mobile experiences
        </h2>

        <p className="text-gray-300 text-base md:text-lg leading-relaxed text-justify">
          I'm{" "}
          <span className="font-semibold text-secondary cursor-pointer">
            Abdul Hanan
          </span>{" "}
          — a React and React Native developer passionate about creating
          high-performance, scalable applications that deliver exceptional user
          experiences. I also have hands-on experience with backend development,
          enabling me to build complete end-to-end solutions.
        </p>

        <div>
          <MsgButton />
        </div>
      </div>

      <div className="w-full lg:w-1/3 flex lg:justify-center items-center">
        <div className="rounded-xl w-[280px] h-[280px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] shadow-lg shadow-[#c813a2] cursor-pointer overflow-hidden">
          <LazyImage
            className="w-full h-full"
            alt="Abdul Hanan"
            src={profile}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
