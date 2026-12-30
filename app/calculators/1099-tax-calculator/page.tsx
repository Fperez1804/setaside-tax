import type { Metadata } from "next";
import { CalculatorPage } from "@/components/CalculatorPage";
import { TaxCalculator } from "@/components/TaxCalculator";

export const metadata: Metadata = {
  title: "1099 Tax Calculator 2027",
  description: "Estimate 2027 self-employment, federal and state tax on 1099 income and the percentage to set aside.",
  alternates: { canonical: "/calculators/1099-tax-calculator" },
};

export default function Page() {
  return (
    <CalculatorPage path="/calculators/1099-tax-calculator" title="1099 Tax Calculator 2027" intro="Enter what you expect to earn and spend this year. Every number updates as you type.">
      <TaxCalculator />
    </CalculatorPage>
  );
}
