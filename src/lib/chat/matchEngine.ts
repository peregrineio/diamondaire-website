/* =============================================================================
   DIAMOND AIRE CHATBOT - KEYWORD MATCHING ENGINE
   Finds the best FAQ response for a given user message.
   ============================================================================= */

import { faqPatterns, fallbackResponse, type FAQPattern } from "./faqPatterns";

/* =============================================================================
   INTERFACES
   ============================================================================= */

export interface MatchResult {
  matched: boolean;
  response: string;
  quickReplies?: string[];
  confidence: number;
  matchedKeywords: string[];
  isEmergency: boolean;
  patternId: string;
}

/* =============================================================================
   HELPER: NORMALIZE MESSAGE
   ============================================================================= */

export function normalizeMessage(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s'-]/g, "") // remove punctuation except apostrophes and hyphens
    .replace(/\s+/g, " ") // collapse multiple spaces
    .trim();
}

/* =============================================================================
   HELPER: CHECK EMERGENCY
   ============================================================================= */

function checkEmergency(normalized: string): FAQPattern | null {
  const emergencyPatterns = faqPatterns.filter((p) => p.isEmergency === true);

  for (const pattern of emergencyPatterns) {
    for (const keyword of pattern.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        return pattern;
      }
    }
  }

  return null;
}

/* =============================================================================
   HELPER: CHECK SPECIAL INTENT
   ============================================================================= */

function checkSpecialIntent(normalized: string): FAQPattern | null {
  const specialPatterns = faqPatterns.filter((p) => p.category === "special");

  for (const pattern of specialPatterns) {
    for (const keyword of pattern.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        return pattern;
      }
    }
  }

  return null;
}

/* =============================================================================
   HELPER: SCORE PATTERN
   ============================================================================= */

function scorePattern(
  normalized: string,
  pattern: FAQPattern
): { score: number; matched: string[] } {
  let score = 0;
  const matched: string[] = [];

  for (const keyword of pattern.keywords) {
    const lowerKeyword = keyword.toLowerCase();
    if (normalized.includes(lowerKeyword)) {
      // Longer keywords = more specific = higher weight
      score += lowerKeyword.length;
      matched.push(keyword);
    }
  }

  return { score, matched };
}

/* =============================================================================
   MAIN: FIND BEST MATCH
   ============================================================================= */

export default function findBestMatch(userMessage: string): MatchResult {
  const normalized = normalizeMessage(userMessage);

  // 1. Check emergency patterns FIRST (highest priority)
  const emergency = checkEmergency(normalized);
  if (emergency) {
    return {
      matched: true,
      response: emergency.response,
      quickReplies: emergency.quickReplies,
      confidence: 1,
      matchedKeywords: emergency.keywords.filter((k) =>
        normalized.includes(k.toLowerCase())
      ),
      isEmergency: true,
      patternId: emergency.id,
    };
  }

  // 2. Check special intents (greeting, thanks, human)
  const special = checkSpecialIntent(normalized);
  if (special) {
    return {
      matched: true,
      response: special.response,
      quickReplies: special.quickReplies,
      confidence: 0.9,
      matchedKeywords: special.keywords.filter((k) =>
        normalized.includes(k.toLowerCase())
      ),
      isEmergency: false,
      patternId: special.id,
    };
  }

  // 3. Score all non-emergency, non-special patterns
  const nonSpecialPatterns = faqPatterns.filter(
    (p) => p.category !== "special" && !p.isEmergency
  );

  let bestScore = 0;
  let bestPattern: FAQPattern | null = null;
  let bestMatched: string[] = [];

  for (const pattern of nonSpecialPatterns) {
    const { score, matched } = scorePattern(normalized, pattern);
    if (score > bestScore) {
      bestScore = score;
      bestPattern = pattern;
      bestMatched = matched;
    }
  }

  // 4. Return best match if score meets threshold (>= 4)
  if (bestScore >= 4 && bestPattern) {
    return {
      matched: true,
      response: bestPattern.response,
      quickReplies: bestPattern.quickReplies,
      confidence: Math.min(bestScore / 20, 1),
      matchedKeywords: bestMatched,
      isEmergency: false,
      patternId: bestPattern.id,
    };
  }

  // 5. Fallback
  return {
    matched: false,
    response: fallbackResponse.response,
    quickReplies: fallbackResponse.quickReplies,
    confidence: 0,
    matchedKeywords: [],
    isEmergency: false,
    patternId: "fallback",
  };
}
