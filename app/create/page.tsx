"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FormCard } from "@/components/FormCard";
import { InputField } from "@/components/InputField";
import { Button } from "@/components/ui/button";
import { UserProfile } from "@/types";
import { Loader } from "@/components/Loader";
import { motion } from "framer-motion";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  age: z.number().min(13, "Must be at least 13 years old").max(100),
  gender: z.string().min(1, "Please select gender"),
  height: z.number().min(100, "Height must be at least 100 cm").max(250),
  weight: z.number().min(30, "Weight must be at least 30 kg").max(300),
  fitnessGoal: z.string().min(1, "Please select a fitness goal"),
  fitnessExperience: z.string().min(1, "Please select experience level"),
  workoutLocation: z.string().min(1, "Please select workout location"),
  dietaryPreferences: z.string().min(1, "Please select dietary preferences"),
  medicalHistory: z.string().optional(),
  stressLevel: z.string().optional(),
  lifestyleNotes: z.string().optional(),
});

export default function CreatePage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<UserProfile>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medicalHistory: "",
      stressLevel: "",
      lifestyleNotes: "",
    },
  });

  const onSubmit = async (data: UserProfile) => {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      if (result.success && result.plan) {
        localStorage.setItem("userProfile", JSON.stringify(data));
        localStorage.setItem("fitnessPlan", JSON.stringify(result.plan));
        router.push("/plan");
      } else {
        alert("Failed to generate plan. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-4xl font-bold mb-2">Create Your Fitness Plan</h1>
        <p className="text-muted-foreground">
          Tell us about yourself to get a personalized workout and diet plan
        </p>
      </motion.div>

      <FormCard>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <InputField
              label="Name"
              name="name"
              register={register}
              errors={errors}
              required
              placeholder="Your name"
            />
            <InputField
              label="Age"
              name="age"
              type="number"
              register={register}
              errors={errors}
              required
              placeholder="25"
            />
            <InputField
              label="Gender"
              name="gender"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              required
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "other", label: "Other" },
              ]}
            />
            <InputField
              label="Height (cm)"
              name="height"
              type="number"
              register={register}
              errors={errors}
              required
              placeholder="175"
            />
            <InputField
              label="Weight (kg)"
              name="weight"
              type="number"
              register={register}
              errors={errors}
              required
              placeholder="70"
            />
            <InputField
              label="Fitness Goal"
              name="fitnessGoal"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              required
              options={[
                { value: "weight_loss", label: "Weight Loss" },
                { value: "muscle_gain", label: "Muscle Gain" },
                { value: "endurance", label: "Endurance" },
                { value: "general_fitness", label: "General Fitness" },
                { value: "strength", label: "Strength Training" },
                { value: "flexibility", label: "Flexibility & Mobility" },
              ]}
            />
            <InputField
              label="Fitness Experience"
              name="fitnessExperience"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              required
              options={[
                { value: "beginner", label: "Beginner" },
                { value: "intermediate", label: "Intermediate" },
                { value: "advanced", label: "Advanced" },
              ]}
            />
            <InputField
              label="Workout Location"
              name="workoutLocation"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              required
              options={[
                { value: "home", label: "Home" },
                { value: "gym", label: "Gym" },
                { value: "outdoor", label: "Outdoor" },
                { value: "mixed", label: "Mixed" },
              ]}
            />
            <InputField
              label="Dietary Preferences"
              name="dietaryPreferences"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              required
              options={[
                { value: "omnivore", label: "Omnivore" },
                { value: "vegetarian", label: "Vegetarian" },
                { value: "vegan", label: "Vegan" },
                { value: "pescatarian", label: "Pescatarian" },
                { value: "keto", label: "Keto" },
                { value: "paleo", label: "Paleo" },
              ]}
            />
            <InputField
              label="Stress Level"
              name="stressLevel"
              type="select"
              control={control}
              setValue={setValue}
              errors={errors}
              options={[
                { value: "low", label: "Low" },
                { value: "moderate", label: "Moderate" },
                { value: "high", label: "High" },
              ]}
            />
          </div>

          <InputField
            label="Medical History (Optional)"
            name="medicalHistory"
            type="textarea"
            register={register}
            errors={errors}
            placeholder="Any medical conditions, injuries, or concerns..."
          />

          <InputField
            label="Lifestyle Notes (Optional)"
            name="lifestyleNotes"
            type="textarea"
            register={register}
            errors={errors}
            placeholder="Work schedule, sleep patterns, activity level, etc."
          />

          <div className="flex justify-end gap-4 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/")}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Generating..." : "Generate Plan"}
            </Button>
          </div>
        </form>
      </FormCard>
    </div>
  );
}

