import MsgButton from "./MsgButton";

const HaveAProject = () => {
  return (
    <section className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex flex-col justify-center items-center py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-purple-500 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-500 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-blue-500 rounded-full blur-2xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-8 leading-tight">
          Have projects in mind? <br />
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            Let's work together
          </span>
        </h2>

        <p className="text-gray-300 text-lg sm:text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
          I'm Abdul Hanan — a React Developer helping startups build performant,
          scalable, and visually engaging web and mobile applications.
        </p>

        <div className="flex justify-center">
          <MsgButton />
        </div>
      </div>

      <div className="absolute top-10 left-10 w-4 h-4 bg-white rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-20 right-20 w-6 h-6 bg-purple-400 rounded-full opacity-40 animate-bounce"></div>
      <div className="absolute bottom-10 left-20 w-3 h-3 bg-pink-400 rounded-full opacity-50 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-blue-400 rounded-full opacity-45 animate-bounce"></div>
    </section>
  );
};

export default HaveAProject;
