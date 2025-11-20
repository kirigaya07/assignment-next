"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader } from "@/components/Loader";
import { motion } from "framer-motion";
import { Trash2, Eye, Calendar, User } from "lucide-react";
import { getSavedPlans, deleteSavedPlan } from "@/lib/storage";
import { FitnessPlan, UserProfile } from "@/types";

interface SavedPlan {
  id: string;
  profile: UserProfile;
  plan: FitnessPlan;
  createdAt: string;
}

export default function SavedPlansPage() {
  const router = useRouter();
  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSavedPlans();
  }, []);

  const loadSavedPlans = () => {
    try {
      const plans = getSavedPlans();
      setSavedPlans(plans);
    } catch (error) {
      console.error("Error loading saved plans:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this saved plan?")) {
      if (deleteSavedPlan(id)) {
        loadSavedPlans();
      }
    }
  };

  const handleView = (plan: SavedPlan) => {
    localStorage.setItem("fitnessPlan", JSON.stringify(plan.plan));
    localStorage.setItem("userProfile", JSON.stringify(plan.profile));
    router.push("/plan");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Saved Plans</h1>
        <p className="text-muted-foreground">
          View and manage your saved fitness plans
        </p>
      </motion.div>

      {savedPlans.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground text-lg mb-4">
                No saved plans yet.
              </p>
              <Button onClick={() => router.push("/create")}>
                Create Your First Plan
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    {plan.profile.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="space-y-2 mb-4 flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {formatDate(plan.createdAt)}
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Goal: </span>
                      <span className="text-muted-foreground capitalize">
                        {plan.profile.fitnessGoal.replace("_", " ")}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Experience: </span>
                      <span className="text-muted-foreground capitalize">
                        {plan.profile.fitnessExperience}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Workout Days: </span>
                      <span className="text-muted-foreground">
                        {plan.plan.workoutPlan.length} days
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleView(plan)}
                      className="flex-1 flex items-center gap-2"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(plan.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

