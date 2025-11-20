import { FitnessPlan, UserProfile } from "@/types";

export function savePlan(profile: UserProfile, plan: FitnessPlan) {
  try {
    const savedPlans = JSON.parse(localStorage.getItem("savedPlans") || "[]");
    const planData = {
      id: Date.now().toString(),
      profile,
      plan,
      createdAt: new Date().toISOString(),
    };
    savedPlans.push(planData);
    localStorage.setItem("savedPlans", JSON.stringify(savedPlans));
    return true;
  } catch (error) {
    console.error("Error saving plan:", error);
    return false;
  }
}

export function getSavedPlans() {
  try {
    return JSON.parse(localStorage.getItem("savedPlans") || "[]");
  } catch (error) {
    console.error("Error getting saved plans:", error);
    return [];
  }
}

export function deleteSavedPlan(id: string) {
  try {
    const savedPlans = getSavedPlans();
    const filtered = savedPlans.filter((p: any) => p.id !== id);
    localStorage.setItem("savedPlans", JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error("Error deleting plan:", error);
    return false;
  }
}

