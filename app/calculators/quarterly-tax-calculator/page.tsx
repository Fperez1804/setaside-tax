import type { Metadata } from "next";
import { CalculatorPage } from "@/components/CalculatorPage";
import { QuarterlyCalculator } from "@/components/QuarterlyCalculator";

export const metadata: Metadata = {
  title: "Quarterly Estimated Tax Calculator 2027",
  description: "Split your 2027 estimated tax into four IRS payments with each due date.",
  alternates: { canonical: "/calculators/quarterly-tax-calculator" },
};

export default function Page() {
  return (
    <CalculatorPage path="/calculators/quarterly-tax-calculator" title="Quarterly Estimated Tax Calculator 2027" intro="See what to send the IRS on each of the four estimated tax deadlines.">
      <QuarterlyCalculator />
    </CalculatorPage>
  );
}
