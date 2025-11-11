import { motion } from "framer-motion";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import Form from "./Form";
import { pageTransition } from "../../lib/animations";

const Contact = () => {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      <Header />
      <Form/>
      <Footer />
    </motion.div>
  );
};

export default Contact;
