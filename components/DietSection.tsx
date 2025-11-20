"use client";

import { DietPlan } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { UtensilsCrossed, Apple, Coffee, Salad } from "lucide-react";
import { ImageModal } from "@/components/ImageModal";
import { useState } from "react";
import { useImageGeneration } from "@/contexts/ImageGenerationContext";

interface DietSectionProps {
  dietPlan: DietPlan;
}

const mealIcons = {
  breakfast: Coffee,
  lunch: UtensilsCrossed,
  dinner: Salad,
  snacks: Apple,
};

export function DietSection({ dietPlan }: DietSectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState<string | null>(null);
  const { isGenerating, setIsGenerating } = useImageGeneration();

  const handleMealClick = async (mealType: string, mealContent: string) => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setImageLoading(mealType);
    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: `Healthy ${mealType} meal: ${mealContent}, professional food photography, high quality` }),
      });
      const data = await response.json();
      if (data.success && data.imageUrl) {
        setSelectedImage(data.imageUrl);
      }
    } catch (error) {
      console.error("Error generating image:", error);
    } finally {
      setImageLoading(null);
      setIsGenerating(false);
    }
  };

  const meals = [
    { key: "breakfast" as const, label: "Breakfast", content: dietPlan.breakfast },
    { key: "lunch" as const, label: "Lunch", content: dietPlan.lunch },
    { key: "dinner" as const, label: "Dinner", content: dietPlan.dinner },
    { key: "snacks" as const, label: "Snacks", content: dietPlan.snacks },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold flex items-center gap-2">
        <UtensilsCrossed className="h-8 w-8 text-primary" />
        Diet Plan
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {meals.map((meal, index) => {
          const Icon = mealIcons[meal.key];
          const isCurrentlyLoading = imageLoading === meal.key;
          const isDisabled = isGenerating && !isCurrentlyLoading;
          
          return (
            <motion.div
              key={meal.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                className={`transition-colors ${
                  isDisabled
                    ? "opacity-50 cursor-not-allowed"
                    : "cursor-pointer hover:bg-accent/50"
                }`}
                onClick={() => !isDisabled && handleMealClick(meal.label, meal.content)}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Icon className="h-5 w-5 text-primary" />
                    {meal.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{meal.content}</p>
                  {isCurrentlyLoading && (
                    <div className="mt-4 flex justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Nutritional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div>
            <span className="font-semibold">Daily Calories: </span>
            <span>{dietPlan.calories}</span>
          </div>
          <div>
            <span className="font-semibold">Macros: </span>
            <span>{dietPlan.macros}</span>
          </div>
        </CardContent>
      </Card>
      <ImageModal
        imageUrl={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
}

