"use client";

import { motion } from "framer-motion";

const words = ["People.", "Skills.", "Time."];

export default function HeroHeading() {
  return (
    <div>
      <motion.p
        className="text-blue-600 uppercase tracking-[5px] font-semibold mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        HR Staffing • IT Recruitment • Technology Solutions
      </motion.p>

      <motion.h1
        className="text-7xl font-extrabold leading-tight text-slate-900"
        initial="hidden"
        animate="visible"
      >
        <AnimatedWord text={`Right ${words[0]}`} delay={0.5} />
        <AnimatedWord text={`Right ${words[1]}`} delay={1.5} />
        <AnimatedWord text={`Right ${words[2]}`} delay={2.5} />
      </motion.h1>
    </div>
  );
}

function AnimatedWord({
  text,
  delay,
}: {
  text: string;
  delay: number;
}) {
  return (
    <motion.div
      className="overflow-hidden"
      initial={{ opacity: 0, y: -80 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        delay,
        ease: "easeOut",
      }}
    >
      <span>
        {text.startsWith("Right") ? (
          <>
            Right{" "}
            <span className="text-blue-600">
              {text.replace("Right ", "")}
            </span>
          </>
        ) : (
          text
        )}
      </span>
    </motion.div>
  );
}