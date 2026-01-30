"use client";

import { motion } from "framer-motion";

/* =============================================================================
   QUICK REPLIES COMPONENT
   Pill-shaped suggestion buttons below bot messages.
   ============================================================================= */

export interface QuickRepliesProps {
  replies: string[];
  onSelect: (reply: string) => void;
  disabled?: boolean;
}

export default function QuickReplies({
  replies,
  onSelect,
  disabled = false,
}: QuickRepliesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-wrap gap-2 mt-3 pl-9"
    >
      {replies.map((reply) => (
        <button
          key={reply}
          onClick={() => onSelect(reply)}
          disabled={disabled}
          className="
            px-4 py-2
            rounded-full
            bg-white
            border border-primary
            text-primary text-sm font-medium
            cursor-pointer
            transition-all duration-150
            hover:bg-primary hover:text-white
            active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed
            focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
          "
        >
          {reply}
        </button>
      ))}
    </motion.div>
  );
}

QuickReplies.displayName = "QuickReplies";
