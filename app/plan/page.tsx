"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FitnessPlan, UserProfile } from "@/types";
import { WorkoutSection } from "@/components/WorkoutSection";
import { DietSection } from "@/components/DietSection";
import { TipsSection } from "@/components/TipsSection";
import { VoicePlayer } from "@/components/VoicePlayer";
import { PDFExportButton } from "@/components/PDFExportButton";
import { SavePlanButton } from "@/components/SavePlanButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Loader } from "@/components/Loader";
import { motion } from "framer-motion";
import { RefreshCw, Quote } from "lucide-react";

export default function PlanPage() {
  const router = useRouter();
  const [plan, setPlan] = useState<FitnessPlan | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [dailyQuote, setDailyQuote] = useState<string | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isLoadingQuote, setIsLoadingQuote] = useState(false);

  useEffect(() => {
    const savedPlan = localStorage.getItem("fitnessPlan");
    const savedProfile = localStorage.getItem("userProfile");

    if (!savedPlan || !savedProfile) {
      router.push("/create");
      return;
    }

    try {
      setPlan(JSON.parse(savedPlan));
      setProfile(JSON.parse(savedProfile));
    } catch (error) {
      console.error("Error parsing saved data:", error);
      router.push("/create");
    }
  }, [router]);

  useEffect(() => {
    fetchDailyQuote();
  }, []);

  const fetchDailyQuote = async () => {
    setIsLoadingQuote(true);
    try {
      const response = await fetch("/api/motivation");
      const data = await response.json();
      if (data.success && data.quote) {
        setDailyQuote(data.quote);
      }
    } catch (error) {
      console.error("Error fetching quote:", error);
    } finally {
      setIsLoadingQuote(false);
    }
  };

  const handleRegenerate = async () => {
    if (!profile) return;
    setIsRegenerating(true);
    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });

      const result = await response.json();
      if (result.success && result.plan) {
        localStorage.setItem("fitnessPlan", JSON.stringify(result.plan));
        setPlan(result.plan);
      } else {
        alert("Failed to regenerate plan. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsRegenerating(false);
    }
  };

  if (!plan || !profile) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Loader />
      </div>
    );
  }

  const fullText = `
    Workout Plan: ${JSON.stringify(plan.workoutPlan)}
    Diet Plan: ${JSON.stringify(plan.dietPlan)}
    Motivation: ${plan.motivation}
    Lifestyle Tips: ${plan.lifestyleTips}
  `;

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">
              Your Personalized Fitness Plan
            </h1>
            <p className="text-muted-foreground">
              Welcome, {profile.name}! Here&apos;s your custom plan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <VoicePlayer text={fullText} type="full" />
            <SavePlanButton plan={plan} profile={profile} />
            <PDFExportButton plan={plan} userName={profile.name} />
            <Button
              variant="outline"
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className="flex items-center gap-2"
            >
              <RefreshCw
                className={`h-4 w-4 ${isRegenerating ? "animate-spin" : ""}`}
              />
              Regenerate
            </Button>
          </div>
        </div>

        {dailyQuote && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-primary/10 border-primary/20">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Quote className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm mb-1">Daily Motivation</p>
                    <p className="text-muted-foreground">{dailyQuote}</p>
                  </div>
                  {isLoadingQuote && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={fetchDailyQuote}
                      className="ml-auto"
                    >
                      Refresh
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </motion.div>

      <div id="plan-content" className="space-y-12">
        <WorkoutSection workoutPlan={plan.workoutPlan} />
        <DietSection dietPlan={plan.dietPlan} />
        <TipsSection
          motivation={plan.motivation}
          lifestyleTips={plan.lifestyleTips}
        />
      </div>
    </div>
  );
}

