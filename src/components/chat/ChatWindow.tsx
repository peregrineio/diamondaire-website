"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/* =============================================================================
   CHAT WINDOW COMPONENT
   Container for the chat conversation with header, scrollable body, and footer.
   ============================================================================= */

export interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
  isEmergency?: boolean;
}

export default function ChatWindow({
  isOpen,
  onClose,
  children,
  footer,
  isEmergency = false,
}: ChatWindowProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="
            fixed z-[9998]
            inset-0 sm:inset-auto
            sm:bottom-24 sm:right-6
            sm:w-[380px] sm:h-[520px]
            flex flex-col
            bg-white
            sm:rounded-2xl
            sm:shadow-[0_8px_30px_rgba(0,0,0,0.12)]
            overflow-hidden
          "
          role="dialog"
          aria-label="Chat with Chill, Diamond Aire assistant"
        >
          {/* Emergency accent line */}
          {isEmergency && (
            <div className="h-1 w-full bg-red-500 flex-shrink-0" aria-hidden="true" />
          )}

          {/* Header */}
          <div
            className="
              flex items-center justify-between
              h-16 px-4 flex-shrink-0
              bg-gradient-to-r from-primary to-diamond-dark-blue
              pt-safe
            "
          >
            {/* Left: Avatar + Name + Status */}
            <div className="flex items-center gap-3">
              {/* Diamond avatar */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white flex-shrink-0">
                <span className="text-lg leading-none select-none">💎</span>
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-sm font-semibold text-white leading-tight">
                  Chill
                </span>
                <span className="flex items-center gap-1.5 text-xs text-white/60">
                  {/* Green online dot */}
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  Online
                </span>
              </div>
            </div>

            {/* Right: Close button */}
            <button
              onClick={onClose}
              className="
                flex items-center justify-center
                w-10 h-10 min-h-[44px] min-w-[44px]
                rounded-lg
                text-white/70
                transition-colors duration-150
                hover:bg-white/10 hover:text-white
                focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50
              "
              aria-label="Close chat"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>

          {/* Body (scrollable messages area) */}
          <div
            className="
              flex-1 overflow-y-auto
              bg-[#f8fafc]
              p-4
            "
          >
            {children}
          </div>

          {/* Footer (input area, pinned below scroll) */}
          {footer && (
            <div className="flex-shrink-0">
              {footer}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

ChatWindow.displayName = "ChatWindow";
