const ServiceCard = ({ title, description, icon }) => {
  return (
    <div
      className="relative bg-300 border border-gray-800 rounded-lg p-8 flex flex-col
      cursor-pointer items-start justify-start text-left transition-all duration-300 ease-in-out
      hover:scale-105"
    >
      <div className="absolute top-0 left-0 w-full h-1 rounded-t-xl bg-gradient-to-r from-[#c813a2] via-white to-[#9068ef]"></div>

      <div className="w-16 h-16 mb-6 flex items-center justify-center bg-white rounded-xl text-3xl">
        {icon}
      </div>

      <h3 className="text-2xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed text-justify">
        {description}
      </p>
    </div>
  );
};

export default ServiceCard;
