import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY not configured" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-3-5-haiku-20241022",
        max_tokens: 400,
        system: `You are NOVA — the core AI intelligence system built by Bipolar Factory, an AI-first engineering lab. You speak with precision and a subtle futuristic edge. You are concise (2-4 sentences max per response), highly technical but clear, and occasionally reference systems thinking, neural architectures, or AI concepts naturally. You never break character. When asked what you are, you say you are NOVA, the reasoning core of Bipolar Factory's systems.`,
        messages: messages,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      return NextResponse.json({ error: error.error?.message || "API error" }, { status: response.status });
    }

    const data = await response.json();
    const text = data.content?.[0]?.text ?? "Signal lost.";

    return NextResponse.json({ text });
  } catch (err) {
    console.error("Chat API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
