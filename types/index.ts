export interface UserProfile {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  fitnessGoal: string;
  fitnessExperience: string;
  workoutLocation: string;
  dietaryPreferences: string;
  medicalHistory?: string;
  stressLevel?: string;
  lifestyleNotes?: string;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  tips: string;
}

export interface WorkoutDay {
  day: string;
  exercises: Exercise[];
}

export interface DietPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string;
  calories: string;
  macros: string;
}

export interface FitnessPlan {
  workoutPlan: WorkoutDay[];
  dietPlan: DietPlan;
  motivation: string;
  lifestyleTips: string;
}

export interface PlanResponse {
  success: boolean;
  plan?: FitnessPlan;
  error?: string;
}

