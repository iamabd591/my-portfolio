import { CONTACT_LINKS, SITE_COPY } from "@/lib/aboutContent";
import { MotionButton } from "@/lib/motion";
import { useState } from "react";


const Form = () => {
  const [formData, setFormData] = useState({
    fullname: "",
    message: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const { fullname, email, message } = formData;

    const text = [
      SITE_COPY.contactWhatsappGreeting,
      "",
      `Name: ${fullname}`,
      `Email: ${email}`,
      `Message: ${message}`,
    ].join("\n");

    window.open(CONTACT_LINKS.whatsappWith(text), "_blank");
  };

  return (
    <section id="contact" className="section-y w-full bg-background">
      <div className="page-wrap grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className="flex min-w-0 flex-col">
          <h2 className="type-section mb-3 sm:mb-4">
            {SITE_COPY.contactTitle.before}
            <span className="bg-linear-to-r from-secondary to-200 bg-clip-text text-transparent">
              {SITE_COPY.contactTitle.accent}
            </span>
          </h2>
          <p className="type-body max-w-md text-muted">
            {SITE_COPY.contactBody}
          </p>
        </div>

        <div className="w-full rounded-2xl border border-border bg-card p-5 sm:p-6 lg:p-7">
          <h3 className="mb-5 text-left text-lg font-semibold text-foreground sm:text-xl">
            {SITE_COPY.contactFormTitle}
          </h3>
          <form onSubmit={handleWhatsAppSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="fullname"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <input
                className="w-full rounded-lg border border-border bg-input px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-secondary sm:text-base"
                placeholder="Enter your full name"
                value={formData.fullname}
                onChange={handleChange}
                name="fullname"
                id="fullname"
                type="text"
                required
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Email
              </label>
              <input
                className="w-full rounded-lg border border-border bg-input px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-secondary sm:text-base"
                placeholder="Enter your email"
                onChange={handleChange}
                value={formData.email}
                type="email"
                name="email"
                id="email"
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                className="w-full resize-none rounded-lg border border-border bg-input px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-secondary sm:text-base"
                placeholder="Enter your message"
                value={formData.message}
                onChange={handleChange}
                name="message"
                id="message"
                required
                rows="4"
              ></textarea>
            </div>
            <MotionButton
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ scale: 1.02 }}
              className="type-cta w-full"
              whileTap={{ scale: 0.98 }}
              type="submit"
            >
              {SITE_COPY.contactSubmit}
            </MotionButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;
