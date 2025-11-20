"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Image from "next/image";

interface ImageModalProps {
  imageUrl: string | null;
  onClose: () => void;
}

export function ImageModal({ imageUrl, onClose }: ImageModalProps) {
  if (!imageUrl) return null;

  return (
    <Dialog open={!!imageUrl} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Exercise/Meal Image</DialogTitle>
        </DialogHeader>
        <div className="relative w-full h-[500px]">
          <Image
            src={imageUrl}
            alt="Generated image"
            fill
            className="object-contain rounded-lg"
            unoptimized
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}

