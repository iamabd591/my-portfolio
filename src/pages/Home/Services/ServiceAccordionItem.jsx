import { FiChevronDown } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";

const ServiceAccordionItem = ({ service, isOpen, onToggle }) => {
  const Icon = service.icon;

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-[#161616] transition-colors dark:border-white/10 dark:bg-[#161616] ${
        isOpen ? "border-200/30" : "hover:border-white/20"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:gap-5 sm:px-6 sm:py-5"
        aria-expanded={isOpen}
      >
        <Icon className="shrink-0 text-2xl text-200 sm:text-[1.65rem]" />
        <span className="flex-1 text-base font-medium text-foreground sm:text-lg">
          {service.title}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-foreground"
        >
          <FiChevronDown className="text-xl" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:pl-[3.75rem] sm:text-base">
              {service.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceAccordionItem;
