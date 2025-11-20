"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Loader2, Volume2 } from "lucide-react";
import { motion } from "framer-motion";

interface VoicePlayerProps {
  text: string;
  type: "workout" | "diet" | "full";
}

export function VoicePlayer({ text, type }: VoicePlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const handlePlay = async () => {
    if (audio && isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    if (audioUrl && audio) {
      audio.play();
      setIsPlaying(true);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/text-to-speech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, type }),
      });

      const data = await response.json();
      if (data.success && data.audioUrl) {
        const newAudio = new Audio(data.audioUrl);
        newAudio.onended = () => setIsPlaying(false);
        setAudio(newAudio);
        setAudioUrl(data.audioUrl);
        newAudio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Error generating speech:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-2"
    >
      <Button
        onClick={handlePlay}
        disabled={isLoading || !text}
        variant="outline"
        size="sm"
        className="flex items-center gap-2"
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : isPlaying ? (
          <Pause className="h-4 w-4" />
        ) : (
          <Play className="h-4 w-4" />
        )}
        <Volume2 className="h-4 w-4" />
        {isLoading
          ? "Generating..."
          : isPlaying
          ? "Pause"
          : "Listen"}
      </Button>
    </motion.div>
  );
}

