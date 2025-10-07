import React, { useEffect, useState } from "react";
import { HashLoader } from "react-spinners";
import { motion } from "framer-motion";

const AILoader = ({ textList = ["Initializing AI Core...", "Analyzing Components...", "Generating UI Layout...", "Finalizing Design..."] }) => {
  const [currentText, setCurrentText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % textList.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [textList]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white">
      {/* Glowing background animation */}
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full animate-pulse" />

      {/* Neon border card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="p-10 rounded-2xl border border-cyan-400/30 backdrop-blur-sm shadow-[0_0_30px_rgba(56,189,248,0.2)]"
      >
        <HashLoader color="#22d3ee" size={80} />

        <motion.p
          key={currentText}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-xl font-medium text-cyan-300 tracking-wide text-center"
        >
          {textList[currentText]}
        </motion.p>

        <motion.p
          className="mt-4 text-sm text-gray-400 tracking-wider"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          powered by <span className="text-cyan-400 font-semibold">GenCom AI</span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default AILoader;
