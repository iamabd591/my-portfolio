import { useState } from "react";
import { motion } from "framer-motion";
import { slideLeft, slideRight, viewport } from "../../../lib/animations";
import { SERVICES, SERVICES_HEADING } from "../../../lib/servicesContent";
import ServiceAccordionItem from "./ServiceAccordionItem";
import ServiceCodePanel from "./ServiceCodePanel";

const Services = () => {
  const [openId, setOpenId] = useState(SERVICES[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="w-full bg-background py-16 sm:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-20 xl:gap-28 lg:px-20 xl:px-28">
        <motion.div
          className="flex flex-col gap-8 sm:gap-10"
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {SERVICES_HEADING}
          </h2>

          <div className="flex flex-col gap-4 sm:gap-5">
            {SERVICES.map((service) => (
              <ServiceAccordionItem
                key={service.id}
                service={service}
                isOpen={openId === service.id}
                onToggle={() => handleToggle(service.id)}
              />
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={slideLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="hidden md:block"
        >
          <ServiceCodePanel />
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
