import { create } from "zustand";
import type { PlanId } from "@/types";

interface UserPreferences {
  plan: PlanId;
  onboardingComplete: boolean;
  segmentLabel: string;
  setPlan: (plan: PlanId) => void;
  setOnboardingComplete: (done: boolean) => void;
  setSegmentLabel: (label: string) => void;
}

export const useUserStore = create<UserPreferences>((set) => ({
  plan: "starter",
  onboardingComplete: false,
  segmentLabel: "Clínica de estética",
  setPlan: (plan) => set({ plan }),
  setOnboardingComplete: (onboardingComplete) => set({ onboardingComplete }),
  setSegmentLabel: (segmentLabel) => set({ segmentLabel }),
}));
