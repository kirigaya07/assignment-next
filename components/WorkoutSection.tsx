"use client";

import { WorkoutDay } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Dumbbell, Clock, Info } from "lucide-react";
import { ImageModal } from "@/components/ImageModal";
import { useState } from "react";
import { useImageGeneration } from "@/contexts/ImageGenerationContext";

interface WorkoutSectionProps {
  workoutPlan: WorkoutDay[];
}

export function WorkoutSection({ workoutPlan }: WorkoutSectionProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageLoading, setImageLoading] = useState<string | null>(null);
  const { isGenerating, setIsGenerating } = useImageGeneration();

  const handleExerciseClick = async (exerciseName: string) => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    setImageLoading(exerciseName);
    try {
      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: `Professional fitness exercise: ${exerciseName}, high quality, clear demonstration` }),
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

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold flex items-center gap-2">
        <Dumbbell className="h-8 w-8 text-primary" />
        Workout Plan
      </h2>
      {workoutPlan.map((day, dayIndex) => (
        <motion.div
          key={dayIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: dayIndex * 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">{day.day}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {day.exercises.map((exercise, exerciseIndex) => {
                const isCurrentlyLoading = imageLoading === exercise.name;
                const isDisabled = isGenerating && !isCurrentlyLoading;
                
                return (
                <motion.div
                  key={exerciseIndex}
                  className={`border rounded-lg p-4 transition-colors ${
                    isDisabled
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:bg-accent/50 cursor-pointer"
                  }`}
                  onClick={() => !isDisabled && handleExerciseClick(exercise.name)}
                  whileHover={!isDisabled ? { scale: 1.02 } : {}}
                  whileTap={!isDisabled ? { scale: 0.98 } : {}}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-2">
                        {exercise.name}
                      </h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                        <div className="flex items-center gap-1">
                          <span className="font-medium">Sets:</span>
                          <span>{exercise.sets}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-medium">Reps:</span>
                          <span>{exercise.reps}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span className="font-medium">Rest:</span>
                          <span>{exercise.rest}</span>
                        </div>
                      </div>
                      {exercise.tips && (
                        <div className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                          <Info className="h-4 w-4 mt-0.5" />
                          <p>{exercise.tips}</p>
                        </div>
                      )}
                    </div>
                    {isCurrentlyLoading && (
                      <div className="ml-4 animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
                    )}
                  </div>
                </motion.div>
              );
              })}
            </CardContent>
          </Card>
        </motion.div>
      ))}
      <ImageModal
        imageUrl={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
}

