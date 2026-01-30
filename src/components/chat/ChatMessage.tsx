"use client";

import { motion } from "framer-motion";

/* =============================================================================
   CHAT MESSAGE COMPONENT
   Renders a single bot or user message bubble with avatar and timestamp.
   ============================================================================= */

export interface ChatMessageData {
  id: string;
  role: "bot" | "user";
  content: string;
  timestamp: Date;
  isEmergency?: boolean;
}

export interface ChatMessageProps {
  message: ChatMessageData;
  isLatest?: boolean;
}

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function parseContent(content: string): string[] {
  return content.split("\n\n");
}

export default function ChatMessage({ message, isLatest }: ChatMessageProps) {
  const isBot = message.role === "bot";

  return (
    <motion.div
      initial={isLatest ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${isBot ? "justify-start" : "justify-end"}`}
    >
      {isBot ? (
        /* Bot message */
        <div className="flex gap-2 max-w-[85%]">
          {/* Avatar */}
          <div className="flex-shrink-0 flex items-start pt-0.5">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-100">
              <span className="text-sm leading-none select-none">💎</span>
            </div>
          </div>

          {/* Bubble */}
          <div>
            <div
              className={`
                rounded-[16px_16px_16px_4px]
                bg-white border border-[#e2e8f0]
                px-4 py-3
                ${message.isEmergency ? "border-l-4 border-l-red-500" : ""}
              `}
            >
              {parseContent(message.content).map((paragraph, i) => (
                <p
                  key={i}
                  className={`text-sm text-gray-800 leading-relaxed whitespace-pre-wrap ${
                    i > 0 ? "mt-2" : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <span className="block mt-1 ml-1 text-[11px] text-gray-400">
              {formatTime(message.timestamp)}
            </span>
          </div>
        </div>
      ) : (
        /* User message */
        <div className="max-w-[85%]">
          <div className="rounded-[16px_16px_4px_16px] bg-primary px-4 py-3">
            {parseContent(message.content).map((paragraph, i) => (
              <p
                key={i}
                className={`text-sm text-white leading-relaxed whitespace-pre-wrap ${
                  i > 0 ? "mt-2" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <span className="block mt-1 mr-1 text-right text-[11px] text-gray-400">
            {formatTime(message.timestamp)}
          </span>
        </div>
      )}
    </motion.div>
  );
}

ChatMessage.displayName = "ChatMessage";
