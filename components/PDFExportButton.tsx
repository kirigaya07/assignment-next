"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { FitnessPlan } from "@/types";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface PDFExportButtonProps {
  plan: FitnessPlan;
  userName: string;
}

export function PDFExportButton({ plan, userName }: PDFExportButtonProps) {
  const handleExport = async () => {
    const element = document.getElementById("plan-content");
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
      });
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${userName}-fitness-plan.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    }
  };

  return (
    <Button onClick={handleExport} variant="outline" className="flex items-center gap-2">
      <Download className="h-4 w-4" />
      Export PDF
    </Button>
  );
}

