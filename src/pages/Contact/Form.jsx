import { useState } from "react";
import { MotionButton } from "@/lib/motion";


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

    const phoneNumber = "+923114482591";
    const text = `Hello Abdul Hanan,%0A%0AName: ${fullname}%0AEmail: ${email}%0AMessage: ${message}`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section id="contact" className="w-full bg-background py-14 sm:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-8 px-6 sm:gap-10 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-20 xl:gap-20 xl:px-28">
        <div className="flex flex-col">
          <h2 className="mb-3 text-3xl font-bold leading-tight tracking-tight text-foreground sm:mb-4 sm:text-4xl lg:text-5xl">
            Have projects in mind? Let&apos;s work{" "}
            <span className="bg-linear-to-r from-secondary to-200 bg-clip-text text-transparent">
              together
            </span>
          </h2>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Have a project in mind? Looking to partner or work together? Reach
            out through the form and I&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="w-full rounded-2xl border border-border bg-card p-5 sm:p-6 lg:p-7">
          <h3 className="mb-5 text-left text-lg font-semibold text-foreground sm:text-xl">
            Get In Touch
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
              className="w-full cursor-pointer rounded-lg bg-secondary px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 sm:text-base"
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
            >
              Send via WhatsApp
            </MotionButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;
