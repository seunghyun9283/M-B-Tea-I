import { motion } from "framer-motion";

export default function LandingView({ onStart }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="text-6xl md:text-8xl font-serif text-[#2A2A2A] tracking-widest mb-16"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        M B T<span className="text-[0.45em] tracking-normal align-baseline relative -top-[0.1em]">(ea)</span> I
      </motion.h1>

      <motion.button
        onClick={onStart}
        className="text-xl md:text-2xl font-serif text-[#7d7d7d] hover:text-[#2A2A2A] transition-colors tracking-widest border-b border-transparent hover:border-[#2A2A2A] pb-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        try
      </motion.button>
    </motion.div>
  );
}
