"use client";
import React from "react";
import { motion } from "framer-motion";
import { Hexagon } from "lucide-react";

interface LoaderProps {
  message?: string;
  size?: "sm" | "md" | "lg";
}

const Loader: React.FC<LoaderProps> = ({
  message = "Syncing Signals...",
  size = "md",
}) => {
  const sizeMap = {
    sm: { icon: 20, container: "h-8" },
    md: { icon: 40, container: "h-32" },
    lg: { icon: 64, container: "h-64" },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`flex flex-col items-center justify-center ${currentSize.container} w-full`}>
      <div className="relative">
        {/* outer pulse */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0, 0.1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Hexagon
            size={currentSize.icon * 1.5}
            className="text-primary/20 fill-primary/5"
            strokeWidth={1}
          />
        </motion.div>

        {/* spinning hexagon */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative z-10"
        >
          <Hexagon
            size={currentSize.icon}
            className="text-primary"
            strokeWidth={1.5}
          />
        </motion.div>

        {/* inner core pulse */}
        <motion.div
          animate={{
            scale: [0.8, 1.1, 0.8],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-2 h-2 bg-primary rounded-full blur-[2px]" />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="mt-6 text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase"
      >
        {message}
      </motion.p>
    </div>
  );
};

export default Loader;
