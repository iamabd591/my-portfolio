import { motion } from "framer-motion";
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

    const phoneNumber = "+923351338139";
    const text = `Hello Abdul Hanan,%0A%0AName: ${fullname}%0AEmail: ${email}%0AMessage: ${message}`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${text}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section className="w-full min-h-screen bg-primary flex flex-col lg:flex-row justify-center items-center px-4 py-12">
      <div className="w-full lg:w-1/2 h-full flex flex-col justify-center items-start lg:items-center mb-10 lg:mb-0">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-full lg:max-w-lg font-bold text-white leading-tight mb-6">
          Have projects in mind? Let’s work{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            together
          </span>
        </h2>
        <p className="text-gray-300 text-sm sm:text-base text-justify md:text-lg max-w-full lg:max-w-lg">
          Have a project in mind? Looking to partner or work together? Reach out
          through the form and I'll get back to you within 24 hours. I'm Abdul
          Hanan — a React Developer who builds performant, scalable, and
          visually engaging web and mobile applications.
        </p>
      </div>

      <div className="w-full lg:w-1/2 flex justify-center items-center">
        <div className="w-full lg:max-w-lg bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20">
          <h3 className="text-white text-xl sm:text-2xl font-bold mb-6 text-center">
            Get In Touch
          </h3>
          <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="fullname"
                className="block text-white text-sm font-medium mb-2"
              >
                Full Name
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2]"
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
                className="block text-white text-sm font-medium mb-2"
              >
                Email
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2]"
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
                className="block text-white text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2] resize-none"
                placeholder="Enter your message"
                value={formData.message}
                onChange={handleChange}
                name="message"
                id="message"
                required
                rows="5"
              ></textarea>
            </div>
            <motion.button
              className="w-full bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white py-3 px-6 rounded-lg font-semibold cursor-pointer"
              transition={{ type: "spring", stiffness: 300 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
            >
              Send via WhatsApp
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Form;
