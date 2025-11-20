import { NextRequest, NextResponse } from "next/server";
import { UserProfile, FitnessPlan } from "@/types";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const PROMPT_TEMPLATE = `You are an elite fitness coach and nutritionist with years of experience. Create a personalized, safe, and effective workout and diet plan based on the user's profile.

User Profile:
{{userInput}}

IMPORTANT GUIDELINES:
- Use only well-known, safe exercises (e.g., Squats, Push-ups, Planks, Lunges, Deadlifts, Bench Press, Pull-ups, etc.)
- Avoid rare, dangerous, or made-up exercise names
- Provide realistic sets, reps, and rest times
- Ensure the diet plan is balanced and nutritious
- Make recommendations appropriate for the user's experience level
- Consider any medical history mentioned
- Provide actionable lifestyle tips

Required Format (MUST FOLLOW EXACTLY - return valid JSON only):

{
  "workoutPlan": [
    {
      "day": "Day 1",
      "exercises": [
        {
          "name": "Exercise Name",
          "sets": "3",
          "reps": "10-12",
          "rest": "60 seconds",
          "tips": "Form tip or variation"
        }
      ]
    }
  ],
  "dietPlan": {
    "breakfast": "Detailed breakfast description with portions",
    "lunch": "Detailed lunch description with portions",
    "dinner": "Detailed dinner description with portions",
    "snacks": "Healthy snack options",
    "calories": "Approximate daily calorie target",
    "macros": "Protein/Carbs/Fats breakdown"
  },
  "motivation": "Personalized motivational message",
  "lifestyleTips": "Practical lifestyle and wellness tips"
}

Return ONLY the JSON object, no markdown formatting, no code blocks, no explanations.`;

export async function POST(request: NextRequest) {
  try {
    const profile: UserProfile = await request.json();

    const userInput = `
Name: ${profile.name}
Age: ${profile.age}
Gender: ${profile.gender}
Height: ${profile.height} cm
Weight: ${profile.weight} kg
Fitness Goal: ${profile.fitnessGoal}
Experience Level: ${profile.fitnessExperience}
Workout Location: ${profile.workoutLocation}
Dietary Preferences: ${profile.dietaryPreferences}
${profile.medicalHistory ? `Medical History: ${profile.medicalHistory}` : ""}
${profile.stressLevel ? `Stress Level: ${profile.stressLevel}` : ""}
${profile.lifestyleNotes ? `Lifestyle Notes: ${profile.lifestyleNotes}` : ""}
`;

    const prompt = PROMPT_TEMPLATE.replace("{{userInput}}", userInput);

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        {
          role: "system",
          content:
            "You are a professional fitness coach. Always return valid JSON only, no markdown, no code blocks.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    let plan: FitnessPlan;
    try {
      plan = JSON.parse(content);
    } catch (parseError) {
      const cleanedContent = content
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim();
      plan = JSON.parse(cleanedContent);
    }

    if (!plan.workoutPlan || !plan.dietPlan) {
      throw new Error("Invalid plan structure");
    }

    return NextResponse.json({ success: true, plan });
  } catch (error: any) {
    console.error("Error generating plan:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to generate plan",
      },
      { status: 500 }
    );
  }
}

