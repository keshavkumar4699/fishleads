import type { LeadIntakePayload, LeadIntakeResponse } from "@/types/api";

const FALLBACK_MAX_CONFIDENCE = 0.96;

function buildFallbackAnalysis(payload: LeadIntakePayload): LeadIntakeResponse {
  const message = payload.message.trim();
  const bookingIntent =
    /(book|appointment|slot|time|consult|session|visit)/i.test(message);
  const followUpIntent =
    /(price|cost|payment|call back|callback|later|follow up)/i.test(message);
  const nextAction: LeadIntakeResponse["nextAction"] = bookingIntent
    ? "book"
    : followUpIntent
      ? "follow_up"
      : "queue";

  const confidence = Math.min(
    FALLBACK_MAX_CONFIDENCE,
    Math.max(0.7, Number((message.length / 120).toFixed(2))),
  );

  return {
    ok: true,
    summary: `Lead from ${payload.phoneNumber} is likely a ${nextAction === "book" ? "booking" : nextAction === "follow_up" ? "follow-up" : "general"} enquiry.`,
    nextAction,
    confidence,
  };
}

function normalizeAIJson(raw: string): Record<string, unknown> | null {
  try {
    const trimmed = raw.trim();
    const match = trimmed.match(/\{[\s\S]*\}/);
    const candidate = match ? match[0] : trimmed;
    return JSON.parse(candidate) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function analyzeLeadIntent(
  payload: LeadIntakePayload,
): Promise<LeadIntakeResponse> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return buildFallbackAnalysis(payload);
  }

  try {
    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          temperature: 0.2,
          max_tokens: 220,
          messages: [
            {
              role: "system",
              content:
                "You are a lead qualification assistant for local service businesses. Return valid JSON with keys: summary, nextAction, confidence. nextAction must be one of 'book', 'follow_up', or 'queue'.",
            },
            {
              role: "user",
              content: `Business ID: ${payload.businessId}\nCustomer: ${payload.customerName ?? "Unknown"}\nPhone: ${payload.phoneNumber}\nMessage: ${payload.message}\nSource: ${payload.source}`,
            },
          ],
        }),
      },
    );

    if (!response.ok) {
      return buildFallbackAnalysis(payload);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };

    const content = data.choices?.[0]?.message?.content ?? "";
    const parsed = normalizeAIJson(content);

    if (!parsed) {
      return buildFallbackAnalysis(payload);
    }

    const nextActionCandidate = parsed.nextAction;
    const confidenceValue = Number(parsed.confidence ?? 0.7);

    const nextAction: LeadIntakeResponse["nextAction"] =
      nextActionCandidate === "book" ||
      nextActionCandidate === "follow_up" ||
      nextActionCandidate === "queue"
        ? nextActionCandidate
        : "queue";

    return {
      ok: true,
      summary: String(parsed.summary ?? "Lead processed successfully."),
      nextAction,
      confidence: Number.isFinite(confidenceValue) ? confidenceValue : 0.7,
    };
  } catch {
    return buildFallbackAnalysis(payload);
  }
}
