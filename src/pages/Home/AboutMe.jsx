import LazyImage from "../../components/common/LazyImage";
import profile from "/src/assets/images/profile.jpg";

const AboutMe = () => {

  return (
    <section
      className="w-full h-full bg-white flex justify-center items-center py-20 px-6"
      id="about"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-80 h-80 rounded-full shadow-2xl border-4 border-white overflow-hidden">
                <LazyImage
                  className="w-full h-full"
                  src={profile}
                  alt="Profile"
                />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          <div className="text-center lg:text-left">
            <h2 className="text-5xl font-bold text-300 mb-6 tracking-tight">
              About Me
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              With over 1 year of hands-on experience in React JS, I've built
              dynamic and responsive web applications that deliver exceptional
              user experiences. In the past 5 months, I've expanded my expertise
              into React Native, developing cross-platform mobile solutions. My
              journey includes working on multiple diverse projects and
              freelancing opportunities, where I've honed my skills in creating
              scalable, efficient, and innovative software solutions.
            </p>

            <div className="bg-200 rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-center lg:justify-start">
                <div className="text-5xl font-bold text-white mr-4">
                  1+
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">
                    Years of Experience
                  </div>
                  <div className="text-sm text-white uppercase tracking-wide">
                    in React JS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
