"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import ChatButton from "./ChatButton";
import ChatWindow from "./ChatWindow";
import ChatMessage, { type ChatMessageData } from "./ChatMessage";
import ChatInput from "./ChatInput";
import QuickReplies from "./QuickReplies";
import TypingIndicator from "./TypingIndicator";
import findBestMatch from "@/lib/chat/matchEngine";

/* =============================================================================
   INTERFACES
   ============================================================================= */

interface Message extends ChatMessageData {
  quickReplies?: string[];
}

/* =============================================================================
   SESSION STORAGE KEYS
   ============================================================================= */

const STORAGE_KEYS = {
  closed: "diamondChatClosed",
  scrollTriggered: "diamondChatScrollTriggered",
  timeTriggered: "diamondChatTimeTriggered",
} as const;

/* =============================================================================
   HELPERS
   ============================================================================= */

function createId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getRandomDelay(): number {
  return 800 + Math.random() * 400; // 800-1200ms
}

function isSessionFlag(key: string): boolean {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function setSessionFlag(key: string): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(key, "true");
  } catch {
    // Silently fail if storage is unavailable
  }
}

/* =============================================================================
   CHAT WIDGET COMPONENT
   ============================================================================= */

export default function ChatWidget() {
  const pathname = usePathname();

  /* ---- State ---- */
  const [isOpen, setIsOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isTyping, setIsTyping] = React.useState(false);
  const [hasGreeted, setHasGreeted] = React.useState(false);
  const [hasEmergency, setHasEmergency] = React.useState(false);
  const [conversationStart, setConversationStart] = React.useState<Date | null>(null);

  /* ---- Refs ---- */
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const chatBodyRef = React.useRef<HTMLDivElement>(null);
  const typingTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const inactivityTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const transcriptSentRef = React.useRef(false);

  /* ==========================================================================
     SCROLL TO BOTTOM
     ========================================================================== */

  const scrollToBottom = React.useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  React.useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  /* ==========================================================================
     ADD BOT MESSAGE
     ========================================================================== */

  const addBotMessage = React.useCallback(
    (content: string, quickReplies?: string[], isEmergencyMsg?: boolean) => {
      const botMsg: Message = {
        id: createId(),
        role: "bot",
        content,
        timestamp: new Date(),
        quickReplies,
        isEmergency: isEmergencyMsg,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    },
    []
  );

  /* ==========================================================================
     GREETING ON FIRST OPEN
     ========================================================================== */

  React.useEffect(() => {
    if (isOpen && !hasGreeted) {
      setHasGreeted(true);
      setConversationStart(new Date());
      setIsTyping(true);

      typingTimeoutRef.current = setTimeout(() => {
        addBotMessage(
          "Hey there! \u{1F48E} I'm Chill, your Diamond Aire assistant!\n\nAC acting up? Need a quote? I'm here to help 24/7!\n\nOr call us anytime at (281) 255-4141 for immediate service.",
          ["AC not cooling", "Need a quote", "Do you service my area?", "Talk to someone"]
        );
      }, 500);
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [isOpen, hasGreeted, addBotMessage]);

  /* ==========================================================================
     HANDLE SEND MESSAGE
     ========================================================================== */

  function handleSendMessage(text: string) {
    // Add user message
    const userMsg: Message = {
      id: createId(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    if (!conversationStart) {
      setConversationStart(new Date());
    }

    // Show typing indicator
    setIsTyping(true);

    // Find best match after a realistic delay
    typingTimeoutRef.current = setTimeout(() => {
      const result = findBestMatch(text);

      if (result.isEmergency) {
        setHasEmergency(true);
      }

      addBotMessage(result.response, result.quickReplies, result.isEmergency);
    }, getRandomDelay());
  }

  /* ==========================================================================
     HANDLE QUICK REPLY SELECT
     ========================================================================== */

  function handleQuickReplySelect(reply: string) {
    // Phone call actions
    if (
      reply.includes("(281)") ||
      reply.toLowerCase() === "call now" ||
      reply.toLowerCase() === "call us" ||
      reply.toLowerCase().startsWith("call ")
    ) {
      window.location.href = "tel:+12812554141";
      return;
    }

    // Email action
    if (reply.toLowerCase() === "send email") {
      window.location.href = "mailto:admin@diamondairemechanical.com";
      return;
    }

    // Navigation actions
    if (reply.toLowerCase() === "schedule online" || reply.toLowerCase() === "schedule service") {
      window.location.href = "/contact";
      return;
    }

    if (reply.toLowerCase() === "get directions") {
      window.open(
        "https://maps.google.com/?q=17844+Mound+Rd+Suite+B+Cypress+TX+77433",
        "_blank"
      );
      return;
    }

    // "All Set!" closes the chat
    if (reply.toLowerCase() === "all set!") {
      handleClose();
      return;
    }

    // Otherwise send as a user message
    handleSendMessage(reply);
  }

  /* ==========================================================================
     HANDLE CLOSE
     ========================================================================== */

  function handleClose() {
    setIsOpen(false);
    setSessionFlag(STORAGE_KEYS.closed);

    // Fire-and-forget transcript send if meaningful conversation
    const userMsgCount = messages.filter((m) => m.role === "user").length;
    if (userMsgCount >= 2 && !transcriptSentRef.current) {
      sendTranscript();
      transcriptSentRef.current = true;
    }
  }

  /* ==========================================================================
     SEND TRANSCRIPT
     ========================================================================== */

  async function sendTranscript() {
    try {
      await fetch("/api/chat-transcript", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
            timestamp: m.timestamp.toISOString(),
            isEmergency: m.isEmergency,
          })),
          page: pathname,
          startTime: conversationStart?.toISOString(),
          endTime: new Date().toISOString(),
          hasEmergency,
        }),
      });
    } catch (e) {
      console.error("Failed to send transcript:", e);
    }
  }

  /* ==========================================================================
     AUTO-OPEN TRIGGERS
     ========================================================================== */

  // 1. Service page trigger (5 seconds on /ac-repair or /heating)
  React.useEffect(() => {
    if (isOpen || isSessionFlag(STORAGE_KEYS.closed)) return;

    const isServicePage =
      pathname?.includes("/ac-repair") || pathname?.includes("/heating");
    if (!isServicePage) return;

    const timer = setTimeout(() => {
      if (!isSessionFlag(STORAGE_KEYS.closed)) {
        setIsOpen(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [pathname, isOpen]);

  // 2. Scroll trigger (50% page scroll, once per session)
  React.useEffect(() => {
    if (isOpen || isSessionFlag(STORAGE_KEYS.scrollTriggered) || isSessionFlag(STORAGE_KEYS.closed)) return;

    function handleScroll() {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;

      const scrollPercent = window.scrollY / scrollHeight;
      if (scrollPercent > 0.5) {
        setSessionFlag(STORAGE_KEYS.scrollTriggered);
        if (!isSessionFlag(STORAGE_KEYS.closed)) {
          setIsOpen(true);
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  // 3. Time trigger (30 seconds, once per session)
  React.useEffect(() => {
    if (isOpen || isSessionFlag(STORAGE_KEYS.timeTriggered) || isSessionFlag(STORAGE_KEYS.closed)) return;

    const timer = setTimeout(() => {
      setSessionFlag(STORAGE_KEYS.timeTriggered);
      if (!isSessionFlag(STORAGE_KEYS.closed)) {
        setIsOpen(true);
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, [isOpen]);

  /* ==========================================================================
     KEYBOARD: ESCAPE TO CLOSE
     ========================================================================== */

  React.useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        handleClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  /* ==========================================================================
     BEFOREUNLOAD: SEND TRANSCRIPT ON PAGE LEAVE
     ========================================================================== */

  React.useEffect(() => {
    function handleUnload() {
      if (transcriptSentRef.current) return;
      const userMsgCount = messages.filter((m) => m.role === "user").length;
      if (userMsgCount < 2) return;

      const payload = JSON.stringify({
        messages: messages.map((m) => ({
          role: m.role,
          content: m.content,
          timestamp: m.timestamp.toISOString(),
          isEmergency: m.isEmergency,
        })),
        page: pathname,
        startTime: conversationStart?.toISOString(),
        endTime: new Date().toISOString(),
        hasEmergency,
      });

      navigator.sendBeacon("/api/chat-transcript", payload);
      transcriptSentRef.current = true;
    }

    window.addEventListener("beforeunload", handleUnload);
    return () => window.removeEventListener("beforeunload", handleUnload);
  }, [messages, pathname, conversationStart, hasEmergency]);

  /* ==========================================================================
     INACTIVITY TIMEOUT: SEND TRANSCRIPT AFTER 2 MIN IDLE
     ========================================================================== */

  React.useEffect(() => {
    // Clear previous timeout
    if (inactivityTimeoutRef.current) {
      clearTimeout(inactivityTimeoutRef.current);
    }

    const userMsgCount = messages.filter((m) => m.role === "user").length;
    if (userMsgCount < 2 || transcriptSentRef.current) return;

    inactivityTimeoutRef.current = setTimeout(() => {
      if (!transcriptSentRef.current) {
        sendTranscript();
        transcriptSentRef.current = true;
      }
    }, 120000); // 2 minutes

    return () => {
      if (inactivityTimeoutRef.current) {
        clearTimeout(inactivityTimeoutRef.current);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages]);

  /* ==========================================================================
     RENDER
     ========================================================================== */

  return (
    <>
      <ChatButton
        isOpen={isOpen}
        onClick={() => (isOpen ? handleClose() : setIsOpen(true))}
        isEmergency={hasEmergency}
      />

      <ChatWindow
        isOpen={isOpen}
        onClose={handleClose}
        isEmergency={hasEmergency}
        footer={<ChatInput onSend={handleSendMessage} disabled={isTyping} />}
      >
        <div ref={chatBodyRef} className="flex flex-col space-y-4">
          {messages.map((msg, i) => (
            <div key={msg.id}>
              <ChatMessage
                message={msg}
                isLatest={i === messages.length - 1}
              />
              {msg.quickReplies &&
                i === messages.length - 1 &&
                !isTyping && (
                  <QuickReplies
                    replies={msg.quickReplies}
                    onSelect={handleQuickReplySelect}
                  />
                )}
            </div>
          ))}

          <AnimatePresence>{isTyping && <TypingIndicator />}</AnimatePresence>

          <div ref={messagesEndRef} />
        </div>
      </ChatWindow>

      {/* Screen reader announcement region */}
      <div aria-live="polite" aria-atomic="false" className="sr-only">
        {messages.length > 0 && messages[messages.length - 1].role === "bot" && (
          <span>
            Chill says: {messages[messages.length - 1].content}
          </span>
        )}
      </div>
    </>
  );
}

ChatWidget.displayName = "ChatWidget";
