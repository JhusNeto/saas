import { OnboardingWizard } from "@/components/forms/onboarding-wizard";

export const metadata = { title: "Onboarding" };

export default function OnboardingPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center py-8">
      <OnboardingWizard />
    </div>
  );
}
