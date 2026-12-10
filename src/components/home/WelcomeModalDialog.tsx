"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ArrowRight } from "lucide-react";

interface WelcomeModalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onGetStarted: () => void;
}

export default function WelcomeModalDialog({
  open,
  onOpenChange,
  onGetStarted,
}: WelcomeModalDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-stockstrail-bg border border-white/10 text-white sm:max-w-md rounded-2xl shadow-2xl">
        <DialogHeader className="space-y-4">
          {/* Icon / Badge */}
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-stockstrail-green-light/10 border border-stockstrail-green-light/30 mx-auto">
            <ArrowRight className="w-5 h-5 text-stockstrail-green-light" />
          </div>

          {/* Title */}
          <DialogTitle className="text-center text-2xl font-product-sans text-white leading-tight">
            Discover Your{" "}
            <span className="gradient-text">Risk Tolerance</span>
          </DialogTitle>

          {/* Subtitle */}
          <DialogDescription className="text-center text-white/70 text-sm px-2">
            Answer a few quick questions to understand how much investment risk
            fits you best.
          </DialogDescription>
        </DialogHeader>

        {/* Value Points */}
        <div className="mt-6 space-y-3 text-sm text-white/80">
          <div className="flex items-start gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-stockstrail-green-light" />
            <p>11-question assessment designed by investment experts</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-stockstrail-green-light" />
            <p>Personalized risk category & asset allocation insights</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-stockstrail-green-light" />
            <p>Takes less than 3 minutes to complete</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-3 pt-6">
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4 bg-transparent border-2 border-white/20 rounded-full text-white hover:border-stockstrail-green-light hover:text-stockstrail-green-light transition-all duration-300 font-medium text-sm sm:text-base"
          >
            <div className="w-2 h-2 sm:w-3 sm:h-3 bg-stockstrail-green-accent rounded-full" />
            Check Your Risk Profile
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
