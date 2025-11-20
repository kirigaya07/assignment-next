"use client";

import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { FitnessPlan, UserProfile } from "@/types";
import { useState } from "react";

interface SavePlanButtonProps {
  plan: FitnessPlan;
  profile: UserProfile;
}

export function SavePlanButton({ plan, profile }: SavePlanButtonProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    try {
      const savedPlans = JSON.parse(
        localStorage.getItem("savedPlans") || "[]"
      );
      const planData = {
        id: Date.now().toString(),
        profile,
        plan,
        createdAt: new Date().toISOString(),
      };
      savedPlans.push(planData);
      localStorage.setItem("savedPlans", JSON.stringify(savedPlans));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (error) {
      console.error("Error saving plan:", error);
    }
  };

  return (
    <Button
      onClick={handleSave}
      variant="outline"
      className="flex items-center gap-2"
    >
      <Save className="h-4 w-4" />
      {saved ? "Saved!" : "Save Plan"}
    </Button>
  );
}

