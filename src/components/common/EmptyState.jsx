import React from "react";

function EmptyState({ title, message }) {
  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center text-center px-6">
      <motion.div
        className="flex flex-col items-center gap-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-600 to-violet-600 blur-lg opacity-40 animate-pulse" />
          <FaExclamationTriangle className="text-5xl text-red-500 relative z-10" />
        </div>

        <h1 className="text-2xl md:text-3xl font-semibold text-white">
          {title}
        </h1>

        <p className="text-gray-400 max-w-md leading-relaxed text-sm md:text-base">
          {message}
        </p>

        <motion.button
          className="mt-4 px-6 py-2.5 rounded-md bg-gradient-to-r from-[#c813a2] to-[#9068ef] text-white font-medium shadow-lg hover:shadow-xl transition"
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Back
        </motion.button>
      </motion.div>
    </div>
  );
}

export default EmptyState;
