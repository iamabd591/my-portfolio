import { MotionDiv, MotionSpan } from "@/lib/motion";
import { AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const ServiceAccordionItem = ({ service, isOpen, onToggle }) => {
  const Icon = service.icon;

  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
        isOpen ? "border-200/40" : "border-border hover:border-200/30"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5 sm:py-4"
        aria-expanded={isOpen}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-200/10 text-200">
          <Icon className="text-xl" />
        </span>
        <span className="flex-1 text-sm font-medium text-foreground sm:text-base lg:text-lg">
          {service.title}
        </span>
        <MotionSpan
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 text-muted"
        >
          <FiChevronDown className="text-xl" />
        </MotionSpan>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <MotionDiv
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="border-t border-border/60 px-4 pb-4 pt-3 text-sm leading-relaxed text-muted sm:px-5 sm:pb-5 sm:pl-17">
              {service.description}
            </p>
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ServiceAccordionItem;
