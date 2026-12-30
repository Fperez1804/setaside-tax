import type { Metadata } from "next";
import { CalculatorPage } from "@/components/CalculatorPage";
import { CompareCalculator } from "@/components/CompareCalculator";

export const metadata: Metadata = {
  title: "1099 vs. W-2 Calculator",
  description: "Compare W-2 salary and benefits with 1099 contractor income after 2027 taxes.",
  alternates: { canonical: "/calculators/1099-vs-w2-calculator" },
};

export default function Page() {
  return (
    <CalculatorPage path="/calculators/1099-vs-w2-calculator" title="1099 vs. W-2 Calculator" intro="A contract that pays more on paper can leave you with less. Compare both after tax.">
      <CompareCalculator />
    </CalculatorPage>
  );
}
