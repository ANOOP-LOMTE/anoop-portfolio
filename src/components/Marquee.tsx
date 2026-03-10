"use client";

import { motion } from "framer-motion";

export default function Marquee({ text }: { text: string }) {
  return (
    <div className="relative w-full overflow-hidden bg-foreground text-background py-6 md:py-10 flex border-y border-foreground/20">
      <motion.div
        className="flex whitespace-nowrap gap-10"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 40,
        }}
      >
        <span className="text-4xl md:text-8xl font-medium tracking-tighter uppercase whitespace-nowrap">
          {text} • {text} • {text} • {text} • {text} • {text} • {text} • {text} • {text} • {text} • 
        </span>
      </motion.div>
    </div>
  );
}
