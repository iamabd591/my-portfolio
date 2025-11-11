import { pageTransition } from "../../lib/animations";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { motion } from "framer-motion";
import Form from "./Form";

const Contact = () => {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <Header />
      <Form />
      <Footer />
    </motion.div>
  );
};

export default Contact;
