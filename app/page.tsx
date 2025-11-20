"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Dumbbell, Sparkles, Target, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            AI Fitness Coach
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Your Personal Training Companion Powered by AI
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get personalized workout plans, diet recommendations, and motivation
            tips tailored specifically to your goals and lifestyle.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/create">
            <Button size="lg" className="text-lg px-8 py-6">
              Get Started
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-8 mt-16"
        >
          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <Dumbbell className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-xl font-semibold">Personalized Workouts</h3>
            <p className="text-muted-foreground">
              AI-generated workout plans based on your fitness level, goals, and
              available equipment.
            </p>
          </div>
          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <Target className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-xl font-semibold">Custom Diet Plans</h3>
            <p className="text-muted-foreground">
              Tailored nutrition recommendations that fit your dietary
              preferences and goals.
            </p>
          </div>
          <div className="space-y-4 p-6 rounded-lg border bg-card">
            <Sparkles className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-xl font-semibold">AI-Powered Insights</h3>
            <p className="text-muted-foreground">
              Get daily motivation, lifestyle tips, and expert guidance to keep
              you on track.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 p-8 rounded-lg border bg-muted/50"
        >
          <TrendingUp className="h-8 w-8 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Why Choose AI Fitness Coach?</h2>
          <ul className="text-left max-w-2xl mx-auto space-y-2 text-muted-foreground">
            <li>✓ Personalized plans based on your unique profile</li>
            <li>✓ Adapts to your experience level and preferences</li>
            <li>✓ Voice-guided workouts and meal plans</li>
            <li>✓ Visual demonstrations of exercises and meals</li>
            <li>✓ Export your plan as PDF for offline access</li>
            <li>✓ Daily motivation and lifestyle tips</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

