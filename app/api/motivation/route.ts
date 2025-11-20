import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function GET(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { success: false, error: "OpenAI API key not configured" },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content:
            "You are a motivational fitness coach. Provide a short, inspiring daily quote about fitness, health, or personal growth. Keep it under 150 characters.",
        },
        {
          role: "user",
          content: "Give me today's motivational fitness quote.",
        },
      ],
      temperature: 0.8,
      max_tokens: 100,
    });

    const quote = completion.choices[0]?.message?.content?.trim();
    if (!quote) {
      throw new Error("No quote generated");
    }

    return NextResponse.json({ success: true, quote });
  } catch (error: any) {
    console.error("Error generating motivation:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate motivation",
      },
      { status: 500 }
    );
  }
}

