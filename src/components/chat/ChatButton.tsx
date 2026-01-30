"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/* =============================================================================
   CHAT BUTTON COMPONENT
   Floating diamond button that opens/closes the chat widget.
   ============================================================================= */

export interface ChatButtonProps {
  isOpen: boolean;
  onClick: () => void;
  hasUnread?: boolean;
  isEmergency?: boolean;
}

export default function ChatButton({
  isOpen,
  onClick,
  isEmergency = false,
}: ChatButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Emergency pulse ring */}
      {isEmergency && !isOpen && (
        <span
          className="absolute inset-0 rounded-full animate-[chat-emergency-pulse_1.5s_ease-in-out_infinite]"
          aria-hidden="true"
        />
      )}

      {/* Shimmer ring (idle state) */}
      {!isOpen && !isEmergency && (
        <span
          className="absolute inset-0 rounded-full animate-[chat-shimmer-ring_3s_ease-in-out_infinite]"
          aria-hidden="true"
        />
      )}

      <motion.button
        onClick={onClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative flex items-center justify-center
          w-14 h-14 sm:w-[60px] sm:h-[60px]
          rounded-full
          bg-diamond-gold
          shadow-[0_4px_20px_rgba(0,0,0,0.15)]
          transition-shadow duration-200
          hover:ring-[3px] hover:ring-primary
          focus:outline-none focus-visible:ring-[3px] focus-visible:ring-primary focus-visible:ring-offset-2
          ${isEmergency && !isOpen ? "ring-2 ring-red-500/60" : ""}
        `}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-center justify-center"
            >
              <X className="w-6 h-6 text-diamond-dark-blue" strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="diamond"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="text-[28px] sm:text-[32px] leading-none select-none"
            >
              💎
            </motion.span>
          )}
        </AnimatePresence>

        {/* Shimmer sweep overlay */}
        {!isOpen && (
          <span
            className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
            aria-hidden="true"
          >
            <span className="absolute inset-0 animate-[chat-shimmer-sweep_3s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full" />
          </span>
        )}
      </motion.button>
    </div>
  );
}

ChatButton.displayName = "ChatButton";
