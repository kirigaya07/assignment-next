"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

interface FormCardProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
}

export function FormCard({ children, title, description }: FormCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6 md:p-8">
        {(title || description) && (
          <div className="mb-6">
            {title && <h2 className="text-2xl font-bold mb-2">{title}</h2>}
            {description && (
              <p className="text-muted-foreground">{description}</p>
            )}
          </div>
        )}
        {children}
      </Card>
    </motion.div>
  );
}
