"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ImageGenerationContextType {
  isGenerating: boolean;
  setIsGenerating: (value: boolean) => void;
}

const ImageGenerationContext = createContext<
  ImageGenerationContextType | undefined
>(undefined);

export function ImageGenerationProvider({ children }: { children: ReactNode }) {
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <ImageGenerationContext.Provider value={{ isGenerating, setIsGenerating }}>
      {children}
    </ImageGenerationContext.Provider>
  );
}

export function useImageGeneration() {
  const context = useContext(ImageGenerationContext);
  if (context === undefined) {
    throw new Error(
      "useImageGeneration must be used within an ImageGenerationProvider"
    );
  }
  return context;
}

