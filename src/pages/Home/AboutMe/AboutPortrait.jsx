import LazyImage from "../../../components/common/LazyImage";

const AboutPortrait = ({ image, alt, years, yearsLabel }) => {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:ml-auto">
      <div className="overflow-hidden rounded-2xl shadow-2xl">
        <LazyImage
          className="aspect-[3/4] w-full object-cover"
          src={image}
          alt={alt}
        />
      </div>

      <div className="absolute -bottom-4 -right-2 rounded-xl bg-200 px-5 py-4 text-white shadow-[0_12px_40px_rgba(144,104,239,0.45)] sm:bottom-6 sm:right-4 sm:px-6 sm:py-5">
        <p className="text-3xl font-bold leading-none sm:text-4xl">{years}</p>
        <p className="mt-1 max-w-[7rem] text-[10px] font-semibold uppercase leading-snug tracking-wide sm:text-xs">
          {yearsLabel}
        </p>
      </div>
    </div>
  );
};

export default AboutPortrait;
