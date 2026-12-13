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
    <section id="services" className="w-full bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-6 sm:gap-10 sm:px-10 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-20 xl:gap-20 xl:px-28">
        <motion.div
          className="flex flex-col gap-6 sm:gap-8"
          variants={slideRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {SERVICES_HEADING}
          </h2>

          <div className="flex flex-col gap-3 sm:gap-4">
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
          className="w-full"
        >
          <ServiceCodePanel />
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
