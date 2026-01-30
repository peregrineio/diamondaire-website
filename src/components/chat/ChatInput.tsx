"use client";

import * as React from "react";
import { Send } from "lucide-react";

/* =============================================================================
   CHAT INPUT COMPONENT
   Text input with send button for composing chat messages.
   ============================================================================= */

export interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export default function ChatInput({
  onSend,
  disabled = false,
  placeholder = "Ask about AC repair, pricing...",
}: ChatInputProps) {
  const [value, setValue] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  function handleSend() {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
    // Re-focus input after sending
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div
      className="
        flex items-center gap-3
        px-4 py-3
        bg-white
        border-t border-[#e2e8f0]
        pb-safe
      "
    >
      {/* Text input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        placeholder={placeholder}
        className="
          flex-1
          bg-[#f1f5f9]
          rounded-full
          px-5 py-3
          text-sm text-gray-800
          placeholder:text-gray-400
          border-none outline-none
          focus:ring-2 focus:ring-primary/20
          transition-shadow duration-150
          disabled:opacity-50
        "
        aria-label="Type your message"
        autoComplete="off"
      />

      {/* Send button */}
      <button
        onClick={handleSend}
        disabled={!canSend}
        className={`
          flex items-center justify-center
          w-11 h-11 min-w-[44px] min-h-[44px]
          rounded-full
          transition-all duration-150
          focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50
          ${
            canSend
              ? "bg-diamond-gold hover:brightness-110 active:scale-95 cursor-pointer"
              : "bg-gray-200 cursor-not-allowed"
          }
        `}
        aria-label="Send message"
      >
        <Send
          className={`w-5 h-5 ${canSend ? "text-diamond-dark-blue" : "text-gray-400"}`}
          strokeWidth={2}
        />
      </button>
    </div>
  );
}

ChatInput.displayName = "ChatInput";
