import { FaExclamationTriangle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import {
  MotionButton,
  MotionDiv,
  MotionH1,
  MotionP,
} from "@/lib/motion";

function EmptyState({ title, message }) {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        staggerChildren: 0.2,
        ease: "easeOut",
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        ease: "easeOut",
        duration: 0.5,
      },
    },
  };

  return (
    <MotionDiv
      className="min-h-screen bg-background flex flex-col items-center justify-center text-center px-6"
      variants={containerVariants}
      animate="visible"
      initial="hidden"
    >
      <MotionDiv className="flex flex-col items-center gap-6" variants={itemVariants}>
        <MotionDiv variants={itemVariants} className="relative">
          <MotionDiv
            className="absolute inset-0 rounded-full bg-linear-to-r from-pink-600 to-violet-600 blur-lg opacity-40"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.6, 0.4],
            }}
            transition={{
              repeat: Infinity,
              ease: "easeInOut",
              duration: 2,
            }}
          />
          <MotionDiv
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              ease: "easeInOut",
              repeat: Infinity,
              duration: 2,
            }}
          >
            <FaExclamationTriangle className="text-5xl text-red-500 relative z-10" />
          </MotionDiv>
        </MotionDiv>

        <MotionH1
          className="text-2xl md:text-3xl font-semibold text-foreground"
          variants={itemVariants}
        >
          {title}
        </MotionH1>

        <MotionP
          className="text-muted max-w-md leading-relaxed text-sm md:text-base"
          variants={itemVariants}
        >
          {message}
        </MotionP>

        <MotionButton
          className="mt-4 px-6 py-2.5 rounded-md bg-linear-to-r from-secondary to-200 text-white font-medium shadow-lg hover:shadow-xl transition"
          onClick={() => navigate(-1)}
          whileTap={{ scale: 0.95 }}
          variants={itemVariants}
          whileHover={{
            boxShadow: "0 0 20px rgba(200, 19, 162, 0.4)",
            transition: { duration: 0.3 },
            scale: 1.05,
          }}
        >
          Back
        </MotionButton>
      </MotionDiv>
    </MotionDiv>
  );
}

export default EmptyState;
