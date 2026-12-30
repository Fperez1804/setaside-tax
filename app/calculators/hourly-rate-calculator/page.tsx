import type { Metadata } from "next";
import { CalculatorPage } from "@/components/CalculatorPage";
import { HourlyCalculator } from "@/components/HourlyCalculator";

export const metadata: Metadata = {
  title: "Freelance Hourly Rate Calculator",
  description: "Find the freelance hourly rate that covers your take-home goal, taxes, expenses and time off.",
  alternates: { canonical: "/calculators/hourly-rate-calculator" },
};

export default function Page() {
  return (
    <CalculatorPage path="/calculators/hourly-rate-calculator" title="Freelance Hourly Rate Calculator" intro="Start with the money you want to keep. We add back tax, expenses and time off.">
      <HourlyCalculator />
    </CalculatorPage>
  );
}
