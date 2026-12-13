import ServiceAccordionItem from "@/pages/Home/Services/ServiceAccordionItem";
import ServiceCodePanel from "@/pages/Home/Services/ServiceCodePanel";
import { slideLeft, slideRight, viewport } from "@/lib/animations";
import { SERVICES, SERVICES_HEADING } from "@/lib/servicesContent";
import { MotionDiv } from "@/lib/motion";
import { useState } from "react";

const Services = () => {
  const [openId, setOpenId] = useState(SERVICES[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="section-y w-full bg-background" id="services">
      <div className="page-wrap grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:items-center lg:gap-16 xl:gap-20">
        <MotionDiv
          className="flex min-w-0 flex-col gap-6 sm:gap-8"
          variants={slideRight}
          whileInView="visible"
          viewport={viewport}
          initial="hidden"
        >
          <h2 className="type-section">{SERVICES_HEADING}</h2>

          <div className="flex flex-col gap-3 sm:gap-4">
            {SERVICES.map((service) => (
              <ServiceAccordionItem
                onToggle={() => handleToggle(service.id)}
                isOpen={openId === service.id}
                service={service}
                key={service.id}
              />
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          variants={slideLeft}
          whileInView="visible"
          viewport={viewport}
          className="w-full"
          initial="hidden"
        >
          <ServiceCodePanel />
        </MotionDiv>
      </div>
    </section>
  );
};

export default Services;
