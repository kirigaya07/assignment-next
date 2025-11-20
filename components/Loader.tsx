"use client";

import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export function Loader() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="text-muted-foreground">Generating your personalized plan...</p>
      </motion.div>
    </div>
  );
}

