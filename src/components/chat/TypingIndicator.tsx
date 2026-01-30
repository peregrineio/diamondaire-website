"use client";

import { motion } from "framer-motion";

/* =============================================================================
   TYPING INDICATOR COMPONENT
   Three bouncing dots to show the bot is "thinking".
   ============================================================================= */

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.2 }}
      className="flex justify-start"
    >
      <div className="flex gap-2 max-w-[85%]">
        {/* Avatar */}
        <div className="flex-shrink-0 flex items-start pt-0.5">
          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100">
            <span className="text-sm leading-none select-none">💎</span>
          </div>
        </div>

        {/* Dots bubble */}
        <div className="flex items-center gap-1 bg-white border border-[#e2e8f0] rounded-[16px_16px_16px_4px] px-4 py-3">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-2 h-2 rounded-full bg-gray-400"
              style={{
                animation: "chat-typing-bounce 1s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

TypingIndicator.displayName = "TypingIndicator";
