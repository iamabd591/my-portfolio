import { useState } from "react";
import { motion } from "framer-motion";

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2,
      },
    },
  };

  const leftVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: 0.3,
      },
    },
  };

  const formVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const inputVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <motion.section
      className="w-full min-h-screen bg-primary flex flex-col lg:flex-row justify-center items-center px-4 py-12"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="w-full lg:w-1/2 h-full flex flex-col justify-center items-start lg:items-center mb-10 lg:mb-0"
        variants={leftVariants}
      >
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-full lg:max-w-lg font-bold text-white leading-tight mb-6"
          variants={leftVariants}
        >
          Have projects in mind? Let’s work{" "}
          <span className="bg-gradient-to-r from-[#c813a2] to-[#9068ef] bg-clip-text text-transparent">
            together
          </span>
        </motion.h2>
        <motion.p
          className="text-gray-300 text-sm sm:text-base text-justify md:text-lg max-w-full lg:max-w-lg"
          variants={leftVariants}
        >
          Have a project in mind? Looking to partner or work together? Reach out
          through the form and I'll get back to you within 24 hours. I'm Abdul
          Hanan — a React Developer who builds performant, scalable, and
          visually engaging web and mobile applications.
        </motion.p>
      </motion.div>

      <motion.div
        className="w-full lg:w-1/2 flex justify-center items-center"
        variants={rightVariants}
      >
        <motion.div
          className="w-full lg:max-w-lg bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20"
          variants={formVariants}
          whileHover={{
            scale: 1.02,
            boxShadow: "0 25px 50px rgba(0, 0, 0, 0.3)",
            transition: { duration: 0.3 }
          }}
        >
          <motion.h3
            className="text-white text-xl sm:text-2xl font-bold mb-6 text-center"
            variants={inputVariants}
          >
            Get In Touch
          </motion.h3>
          <motion.form
            onSubmit={handleWhatsAppSubmit}
            className="space-y-5"
            variants={formVariants}
          >
            <motion.div variants={inputVariants}>
              <label
                htmlFor="fullname"
                className="block text-white text-sm font-medium mb-2"
              >
                Full Name
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2] transition-all duration-300"
                placeholder="Enter your full name"
                value={formData.fullname}
                onChange={handleChange}
                name="fullname"
                id="fullname"
                type="text"
                required
              />
            </motion.div>
            <motion.div variants={inputVariants}>
              <label
                htmlFor="email"
                className="block text-white text-sm font-medium mb-2"
              >
                Email
              </label>
              <input
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2] transition-all duration-300"
                placeholder="Enter your email"
                onChange={handleChange}
                value={formData.email}
                type="email"
                name="email"
                id="email"
                required
              />
            </motion.div>
            <motion.div variants={inputVariants}>
              <label
                htmlFor="message"
                className="block text-white text-sm font-medium mb-2"
              >
                Message
              </label>
              <textarea
                className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#c813a2] resize-none transition-all duration-300"
                placeholder="Enter your message"
                value={formData.message}
                onChange={handleChange}
                name="message"
                id="message"
                required
                rows="5"
              ></textarea>
            </motion.div>
            <motion.button
              className="w-full bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white py-3 px-6 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              type="submit"
              variants={inputVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 20px rgba(200, 19, 162, 0.4)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              Send via WhatsApp
            </motion.button>
          </motion.form>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Form;
