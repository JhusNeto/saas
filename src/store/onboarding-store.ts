import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OnboardingState {
  step: number;
  segment: string;
  revenueBand: string;
  goal: string;
  businessName: string;
  useDemoData: boolean;
  setStep: (step: number) => void;
  setSegment: (segment: string) => void;
  setRevenueBand: (band: string) => void;
  setGoal: (goal: string) => void;
  setBusinessName: (name: string) => void;
  setUseDemoData: (use: boolean) => void;
  reset: () => void;
}

const initial = {
  step: 0,
  segment: "",
  revenueBand: "",
  goal: "",
  businessName: "",
  useDemoData: true,
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initial,
      setStep: (step) => set({ step }),
      setSegment: (segment) => set({ segment }),
      setRevenueBand: (revenueBand) => set({ revenueBand }),
      setGoal: (goal) => set({ goal }),
      setBusinessName: (businessName) => set({ businessName }),
      setUseDemoData: (useDemoData) => set({ useDemoData }),
      reset: () => set(initial),
    }),
    { name: "lucroclaro-onboarding" }
  )
);
