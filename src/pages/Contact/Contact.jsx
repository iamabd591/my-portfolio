import { motion } from "framer-motion";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Form from "./Form";

const Contact = () => {
  const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.2,
      },
    },
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <Header />
      <Form/>
      <Footer />
    </motion.div>
  );
};

export default Contact;
