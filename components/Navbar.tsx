"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Dumbbell } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link href="/" className="flex items-center space-x-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">AI Fitness Coach</span>
          </Link>
        </motion.div>
        <div className="flex items-center space-x-4">
          <Link href="/saved">
            <Button variant="ghost">Saved Plans</Button>
          </Link>
          <ThemeToggle />
          <Link href="/create">
            <Button>Get Started</Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
