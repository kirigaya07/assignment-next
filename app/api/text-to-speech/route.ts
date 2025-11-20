import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { text, type } = await request.json();

    if (!text) {
      return NextResponse.json(
        { success: false, error: "Text is required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";
    const voice = process.env.OPENAI_TTS_VOICE || "alloy";

    const speech = await openai.audio.speech.create({
      model,
      voice,
      input: text.substring(0, 4000),
    });

    const audioBuffer = Buffer.from(await speech.arrayBuffer());
    const base64Audio = audioBuffer.toString("base64");
    const audioUrl = `data:audio/mpeg;base64,${base64Audio}`;

    return NextResponse.json({ success: true, audioUrl });
  } catch (error: any) {
    console.error("Error generating speech:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate speech",
      },
      { status: 500 }
    );
  }
}

