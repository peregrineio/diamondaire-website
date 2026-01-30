import { NextResponse } from "next/server";
import { Resend } from "resend";

/* =============================================================================
   CHAT TRANSCRIPT API ROUTE
   POST /api/chat-transcript
   Receives chat transcripts and emails them to the business owner.
   ============================================================================= */

const RECIPIENT = "admin@diamondairemechanical.com";
const SENDER = process.env.RESEND_FROM_EMAIL || "Diamond Aire Chat <noreply@diamondairemechanical.com>";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

/* =============================================================================
   INTERFACES
   ============================================================================= */

interface TranscriptMessage {
  role: "bot" | "user";
  content: string;
  timestamp: string;
  isEmergency?: boolean;
}

interface TranscriptRequest {
  messages: TranscriptMessage[];
  page: string;
  startTime: string;
  endTime: string;
  hasEmergency: boolean;
}

/* =============================================================================
   HELPERS
   ============================================================================= */

function formatDuration(startTime: string, endTime: string): string {
  const start = new Date(startTime).getTime();
  const end = new Date(endTime).getTime();
  const diffMs = end - start;

  if (diffMs < 0) return "Unknown";

  const totalSeconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes === 0) return `${seconds} seconds`;
  return `${minutes} minute${minutes !== 1 ? "s" : ""} ${seconds} second${seconds !== 1 ? "s" : ""}`;
}

function formatTimestamp(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    return "";
  }
}

function formatDate(isoString: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br/>");
}

/* =============================================================================
   BUILD HTML EMAIL
   ============================================================================= */

function buildEmailHtml(data: TranscriptRequest): string {
  const userMessages = data.messages.filter((m) => m.role === "user");
  const duration = formatDuration(data.startTime, data.endTime);
  const dateStr = formatDate(data.startTime);

  const messagesHtml = data.messages
    .map((msg) => {
      const time = formatTimestamp(msg.timestamp);
      const label = msg.role === "bot" ? "CHILL (Bot)" : "VISITOR";
      const bgClass = msg.role === "bot" ? "bot" : "visitor";
      const emergencyStyle = msg.isEmergency
        ? ' style="border-left: 4px solid #ef4444;"'
        : "";

      return `
        <div class="message ${bgClass}"${emergencyStyle}>
          <div class="label">[${label}] <span class="timestamp">${time}</span></div>
          <div>${escapeHtml(msg.content)}</div>
        </div>
      `;
    })
    .join("");

  const emergencyBanner = data.hasEmergency
    ? `
      <div class="emergency">
        <strong>\u{1F6A8} EMERGENCY DETECTED</strong> - Visitor indicated an AC/HVAC emergency during this conversation.
      </div>
    `
    : "";

  const prioritySection = data.hasEmergency
    ? `
      <div class="priority">
        <h3>\u{1F525} HIGH PRIORITY FOLLOW-UP</h3>
        <p>This visitor indicated an AC emergency. If they haven't called within the hour, consider proactive outreach.</p>
      </div>
    `
    : "";

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; }
    .header { background: linear-gradient(135deg, #1E3A5F, #152a47); color: white; padding: 24px; }
    .header h1 { margin: 0; font-size: 20px; }
    .header p { margin: 4px 0 0; opacity: 0.7; font-size: 14px; }
    .content { padding: 24px; }
    .stats { background: #f8fafc; padding: 16px; margin: 0 0 24px; border-radius: 8px; border: 1px solid #e2e8f0; }
    .stats p { margin: 6px 0; font-size: 14px; }
    .emergency { background: #fef2f2; border-left: 4px solid #ef4444; padding: 12px 16px; margin: 0 0 24px; border-radius: 0 8px 8px 0; font-size: 14px; }
    .transcript-header { font-size: 16px; font-weight: bold; margin: 24px 0 12px; color: #1E3A5F; }
    .message { margin: 8px 0; padding: 12px 16px; border-radius: 8px; font-size: 14px; }
    .message .label { font-weight: bold; font-size: 12px; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
    .message .timestamp { font-weight: normal; color: #9ca3af; }
    .bot { background: #f1f5f9; }
    .visitor { background: #1E3A5F; color: white; }
    .visitor .label { color: #FFD700; }
    .visitor .timestamp { color: rgba(255,255,255,0.5); }
    .priority { background: #fef2f2; border: 2px solid #ef4444; padding: 16px; margin: 24px 0; border-radius: 8px; }
    .priority h3 { margin: 0 0 8px; color: #dc2626; }
    .priority p { margin: 0; font-size: 14px; }
    .footer { border-top: 1px solid #e2e8f0; padding: 16px 24px; }
    .footer p { color: #9ca3af; font-size: 12px; margin: 0; }
  </style>
</head>
<body>
  <div class="header">
    <h1>${data.hasEmergency ? "\u{1F6A8}" : "\u{1F48E}"} New Chat Conversation</h1>
    <p>${dateStr}</p>
  </div>

  <div class="content">
    ${emergencyBanner}

    <div class="stats">
      <p><strong>\u{1F4C5} Date:</strong> ${dateStr}</p>
      <p><strong>\u{1F4CD} Page:</strong> ${escapeHtml(data.page)}</p>
      <p><strong>\u{23F1}\u{FE0F} Duration:</strong> ${duration}</p>
      <p><strong>\u{1F4AC} Messages:</strong> ${data.messages.length} total (${userMessages.length} from visitor)</p>
    </div>

    <div class="transcript-header">Conversation Transcript</div>

    ${messagesHtml}

    ${prioritySection}
  </div>

  <div class="footer">
    <p>Sent automatically by Diamond Aire Chat System \u{1F48E}</p>
  </div>
</body>
</html>`;
}

/* =============================================================================
   BUILD PLAIN TEXT VERSION
   ============================================================================= */

function buildPlainText(data: TranscriptRequest): string {
  const userMessages = data.messages.filter((m) => m.role === "user");
  const duration = formatDuration(data.startTime, data.endTime);

  let text = "";

  if (data.hasEmergency) {
    text += "!!! EMERGENCY DETECTED !!!\n\n";
  }

  text += `Diamond Aire Chat Transcript\n`;
  text += `${"=".repeat(40)}\n`;
  text += `Date: ${formatDate(data.startTime)}\n`;
  text += `Page: ${data.page}\n`;
  text += `Duration: ${duration}\n`;
  text += `Messages: ${data.messages.length} total (${userMessages.length} from visitor)\n`;
  text += `${"=".repeat(40)}\n\n`;

  for (const msg of data.messages) {
    const time = formatTimestamp(msg.timestamp);
    const label = msg.role === "bot" ? "CHILL" : "VISITOR";
    const emergency = msg.isEmergency ? " [EMERGENCY]" : "";
    text += `[${label}]${emergency} ${time}\n`;
    text += `${msg.content}\n\n`;
  }

  if (data.hasEmergency) {
    text += `${"=".repeat(40)}\n`;
    text += `HIGH PRIORITY: Visitor indicated an emergency.\n`;
    text += `Follow up if they haven't called within the hour.\n`;
  }

  return text;
}

/* =============================================================================
   POST HANDLER
   ============================================================================= */

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TranscriptRequest;

    // Validate required fields
    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Invalid request: messages array required" },
        { status: 400 }
      );
    }

    // Rate limiting: skip if fewer than 2 user messages
    const userMessageCount = body.messages.filter(
      (m) => m.role === "user"
    ).length;
    if (userMessageCount < 2) {
      return NextResponse.json({ success: true, skipped: true });
    }

    // Build email content
    const subject = body.hasEmergency
      ? "\u{1F6A8}\u{1F48E} Diamond Aire Chat - EMERGENCY Visitor"
      : "\u{1F48E} Diamond Aire Chat - New Visitor Conversation";

    const html = buildEmailHtml(body);
    const text = buildPlainText(body);

    // Send email via Resend
    const resend = getResend();
    const { error } = await resend.emails.send({
      from: SENDER,
      to: [RECIPIENT],
      subject,
      html,
      text,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Chat transcript error:", e);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
