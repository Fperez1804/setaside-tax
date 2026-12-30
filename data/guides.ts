export type Guide = {
  slug: string;
  title: string;
  short: string;
  description: string;
  intro: string;
  sections: { h: string; p: string[]; list?: string[] }[];
  faq: { q: string; a: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "how-much-to-set-aside-for-1099-taxes",
    title: "How Much Should You Set Aside for 1099 Taxes?",
    short: "How much to set aside",
    description: "A practical percentage for saving from every freelance payment, and how to tighten it.",
    intro: "When a client pays you on a 1099, nothing is withheld. The full amount lands in your account, but part of it already belongs to the IRS and probably to your state. A common rule of thumb is 25% to 30%. It is a reasonable start, but your real number can be well below or above it.",
    sections: [
      { h: "What the money has to cover", p: ["Three separate taxes usually apply. Self-employment tax funds Social Security and Medicare at a combined 15.3% on 92.35% of your net profit. Federal income tax is charged in brackets from 10% to 37% on taxable income. State income tax ranges from nothing to more than 10% at the top of a few states.", "All three start from profit, not revenue. A $70,000 year with $15,000 of legitimate expenses is taxed like a $55,000 year, so good records lower the amount you need to save."] },
      { h: "Starting percentages by situation", p: ["These are planning ranges, measured against gross 1099 income for someone whose freelancing is their main job."], list: ["Profit under $30,000 in a no-income-tax state: about 15% to 20%.", "Profit of $30,000 to $80,000: about 20% to 28%, depending on your state.", "Profit above $100,000: often 30% or more.", "Side income on top of a W-2 salary: your freelance dollars sit in your highest bracket, so 30% to 40% is safer."] },
      { h: "Build the habit", p: ["Open a separate high-yield savings account and move your percentage the day each payment clears. Treat that balance as unavailable. When a quarterly deadline arrives, you pay from the account instead of scrambling.", "Recheck your percentage every quarter. A new client, a big equipment purchase or a change in filing status can move it by several points."] },
      { h: "If you also have a paycheck", p: ["You can ask your employer to withhold extra by submitting a new Form W-4. Withholding is treated as paid evenly through the year, so it can cover side income without separate quarterly payments."] },
      { h: "When your income is uneven", p: ["A percentage works better than a fixed monthly amount because it scales with what you actually earn. A slow month moves less into savings and a strong month moves more. At year end, any surplus is yours to keep or to roll toward next April's first payment."] },
      { h: "A quick worked check", p: ["Say you are single, expect $50,000 of 1099 income and $5,000 of expenses, and live in a state without income tax. Self-employment tax on $45,000 of profit is about $6,360. Federal income tax applies only after subtracting half of that, the standard deduction and, if you qualify, the business income deduction, so it is far smaller than the bracket names suggest. Together the total lands well under a quarter of gross.", "Put the same person in a state with a 5% tax and the share rises by a few points. That is why a calculator beats a rule of thumb: enter your own figures, note the percentage and use it until your income or expenses change in a meaningful way."] },
    ],
    faq: [
      { q: "Is 30% enough to set aside for 1099 taxes?", a: "For many freelancers it is more than enough, but high earners, people in high-tax states and side earners with a large salary can need more. Run your own figures to check." },
      { q: "Should I set aside a percentage of revenue or profit?", a: "Either works if you are consistent. Saving a percentage of each gross payment is simpler, while a percentage of profit is more precise if your expenses are large." },
    ],
  },
  {
    slug: "uber-doordash-tax-deductions-2027",
    title: "Uber and DoorDash Tax Deductions for 2027",
    short: "Uber and DoorDash deductions",
    description: "Mileage, phone, fees and the other write-offs rideshare and delivery drivers should track.",
    intro: "Rideshare and delivery drivers are independent contractors. You pay tax on profit, so every ordinary and necessary business cost you record lowers both self-employment tax and income tax. For many drivers, mileage is by far the largest deduction.",
    sections: [
      { h: "Mileage: the big one", p: ["The IRS business standard mileage rate for 2027 is 76.5 cents per mile. Drive 12,000 business miles and you can deduct $9,180. You may instead deduct actual costs such as gas, insurance, repairs and depreciation, multiplied by your business-use percentage.", "If you want the option of the standard rate for a car you own, choose it in the first year you use that car for business. Commuting from home to your usual first pickup area is generally not deductible, though a qualifying home office can change that."] },
      { h: "Other common deductions", p: ["Claim the business share of anything you use both ways."], list: ["Platform service fees and commissions shown in your annual summary.", "Tolls and parking during deliveries or rides (not tickets).", "The business portion of your phone bill and data plan.", "Phone mounts, chargers, insulated delivery bags and dash cameras.", "Water, mints or wipes offered to passengers.", "Roadside assistance, to the extent of business use, if you use actual expenses."] },
      { h: "Records that hold up", p: ["Keep a contemporaneous mileage log with the date, miles and business purpose of each trip. An app that runs while you work is the easiest method. The mileage in a platform's tax summary often counts only time on a trip, so your own log usually captures more.", "Save receipts digitally and use one card for business purchases."] },
      { h: "Forms and tips", p: ["You may receive a 1099-K, a 1099-NEC or neither. The 1099-K federal reporting threshold is $20,000 and more than 200 transactions, but all income is taxable whether or not a form arrives.", "Drivers may also qualify for the temporary federal deduction of up to $25,000 in qualified tips through 2028. It phases out at higher incomes, reduces income tax only and does not reduce self-employment tax. Our calculator does not include it."] },
      { h: "What you cannot deduct, and a sample year", p: ["Parking tickets and traffic fines are never deductible. Ordinary clothing, everyday meals on a shift and your normal commute are not business costs either. If you use the standard mileage rate, do not also deduct gas, repairs, insurance or depreciation, because the rate already covers them.", "Picture a driver with $38,000 in earnings, 15,000 logged business miles and $1,200 of other costs. Mileage alone is $11,475, so taxable profit starts near $25,300, not $38,000. Missing a third of those miles in the log would add roughly $3,800 of taxable profit. Set up tracking before your first shift, and reconcile it with your odometer at the start and end of each year."] },
    ],
    faq: [
      { q: "What is the 2027 IRS business mileage rate?", a: "The business standard mileage rate for 2027 is 76.5 cents per mile." },
      { q: "Do I owe tax if I do not receive a 1099?", a: "Yes. All business income is taxable whether or not a platform sends you a form." },
    ],
  },
  {
    slug: "1099-vs-w2-tax-differences",
    title: "1099 vs. W-2: The Real Tax Differences",
    short: "1099 vs. W-2",
    description: "Why a contract rate has to be higher than a salary to leave you in the same place.",
    intro: "A W-2 employee and a 1099 contractor can earn the same headline figure and end the year with very different amounts. The gap comes from payroll tax, benefits, expenses and who handles the paperwork.",
    sections: [
      { h: "Payroll tax", p: ["Employees pay 7.65% of wages toward Social Security and Medicare, and the employer pays a matching 7.65%. A contractor pays both sides as self-employment tax: 15.3% on 92.35% of net profit. Half of that amount is deductible when figuring income tax, which softens the difference but does not erase it.", "For 2027, the 12.4% Social Security portion stops at $192,300 of combined earnings. Medicare has no cap."] },
      { h: "Deductions", p: ["Contractors can deduct business expenses such as equipment, software, mileage and a qualifying home office. Employees generally cannot deduct unreimbursed job costs on a federal return.", "Many contractors also get the qualified business income deduction of up to 20%, which lowers federal income tax. Income limits apply, especially to service professions. Self-employed people may also deduct health insurance premiums and larger retirement contributions when they qualify."] },
      { h: "Benefits have a dollar value", p: ["Before comparing offers, add up what an employer would give you:"], list: ["Health, dental and vision premiums paid by the employer.", "401(k) match.", "Paid vacation, holidays and sick leave.", "Unemployment and workers' compensation coverage."] },
      { h: "Timing and paperwork", p: ["W-2 tax is withheld each payday. Contractors usually make four estimated payments and may owe a penalty if they pay too little or too late.", "As a quick screen, many people ask for a contract rate 25% to 50% above the equivalent salary rate. Then test the actual numbers, because state tax and the value of benefits change the answer."] },
      { h: "Classification matters", p: ["You do not get to pick the label freely. Whether someone is an employee depends on how much control the business has over the work. If you believe you are misclassified, the IRS and your state labor agency have processes for reviewing it."] },
      { h: "A side-by-side illustration", p: ["Compare an $80,000 salary with a $100,000 contract. The employee has about $6,120 of payroll tax withheld and may receive several thousand dollars of health coverage and retirement match on top of pay. The contractor with $6,000 of expenses has $94,000 of profit and owes roughly $13,300 of self-employment tax before any income tax.", "The contract can still come out ahead, but the margin is much thinner than the $20,000 headline gap. It also carries unpaid time between projects and the risk of a client paying late. Price those in, and keep a cash cushion of several months before you make the switch."] },
    ],
    faq: [
      { q: "Do 1099 workers pay more tax than W-2 employees?", a: "They pay both halves of Social Security and Medicare, but they can deduct business expenses and may qualify for the business income deduction. The net difference depends on your numbers." },
      { q: "How much higher should a 1099 rate be?", a: "Many people start by asking 25% to 50% above the equivalent salary rate, then adjust for benefits, expenses and state tax." },
    ],
  },
  {
    slug: "quarterly-estimated-taxes-explained",
    title: "Quarterly Estimated Taxes Explained",
    short: "Quarterly estimated taxes",
    description: "Who has to pay, the 2027 due dates and the safe harbor rules that prevent penalties.",
    intro: "The US tax system is pay-as-you-go. If no employer is withholding for you, you are expected to send tax in during the year. Those payments are called estimated taxes and are made with Form 1040-ES or online.",
    sections: [
      { h: "Who needs to pay", p: ["Individuals generally need to make estimated payments if they expect to owe $1,000 or more when they file, after subtracting withholding and credits. That includes self-employment tax, so a modest side business can cross the line."] },
      { h: "The 2027 deadlines", p: ["The four periods are not equal quarters."], list: ["April 15, 2027: income from January through March.", "June 15, 2027: income from April and May.", "September 15, 2027: income from June through August.", "January 18, 2028: income from September through December. January 15 is a Saturday and January 17 is a federal holiday."] },
      { h: "Safe harbor rules", p: ["You can generally avoid an underpayment penalty by paying, on time, the smaller of 90% of this year's tax or 100% of last year's total tax. If your adjusted gross income last year was above $150,000, the prior-year figure becomes 110%.", "The prior-year method is popular because you know the number in January. You may still owe a balance in April, but without the penalty."] },
      { h: "How to pay", p: ["Use IRS Direct Pay, your IRS Online Account, a debit or credit card (fees apply) or EFTPS if you already use it. Choose estimated tax and the correct tax year, and keep each confirmation.", "Most states with an income tax have their own estimated payments, sometimes with different amounts or dates."] },
      { h: "Uneven income", p: ["If most of your money arrives late in the year, the annualized income installment method on Form 2210 can lower early payments. It takes more bookkeeping but matches payments to when you earned the income."] },
      { h: "Missed a date?", p: ["Pay as soon as you can. The penalty works like interest, so it grows with the time the money is outstanding."] },
      { h: "A simple routine", p: ["Put all four dates in your calendar with a reminder two weeks ahead. In January, look at last year's total tax on your return and divide the safe harbor amount by four. That gives you a fixed payment you can rely on, even if you do not yet know what this year will bring.", "Mid-year, compare your actual profit with your plan. If business is much stronger, set extra cash aside for April or raise the later payments. If it is much weaker, rerun the numbers before paying more than you need. Keep every confirmation with your tax records so you can report the exact amounts when you file."] },
    ],
    faq: [
      { q: "Do I have to pay quarterly taxes in my first year of freelancing?", a: "You generally do if you expect to owe $1,000 or more after withholding and credits. The prior-year safe harbor may still protect you, depending on last year's tax." },
      { q: "Can W-2 withholding replace estimated payments?", a: "Yes, if the extra withholding covers enough of your total tax. Withholding is generally treated as paid evenly through the year." },
    ],
  },
  {
    slug: "freelance-home-office-deduction-guide",
    title: "The Freelance Home Office Deduction Guide",
    short: "Home office deduction",
    description: "Who qualifies, the simplified and regular methods, and mistakes to avoid.",
    intro: "If you run your business from home, part of your housing cost may be deductible. The rules are specific but not mysterious, and renters qualify as well as homeowners.",
    sections: [
      { h: "Two tests to pass", p: ["The space must be used regularly and exclusively for business, and it must generally be your principal place of business. It can be part of a room, as long as that part is used only for work. A kitchen table where the family also eats does not qualify.", "Administrative work counts. If you do billing and scheduling at home and have no other fixed location for it, your home can be your principal place of business even if you serve clients elsewhere. Daycare providers and inventory storage have exceptions to the exclusive-use rule."] },
      { h: "Simplified method", p: ["Deduct $5 per square foot of office space, up to 300 square feet, for a maximum of $1,500. There is little paperwork and no depreciation to recapture later."] },
      { h: "Regular method", p: ["Calculate the business percentage of your home, usually office square feet divided by total square feet. Apply it to eligible costs on Form 8829:"], list: ["Rent, or mortgage interest and depreciation if you own.", "Utilities.", "Renters or homeowners insurance.", "Property taxes.", "Repairs that benefit the whole home."] },
      { h: "An example", p: ["A 150 square foot office in a 1,000 square foot apartment is 15%. With $24,000 of annual rent and $2,400 of utilities and insurance, the regular method gives $3,960. The simplified method gives $750. Higher housing costs usually favor the regular method."] },
      { h: "Mistakes to avoid", p: ["The deduction cannot create a business loss beyond the limits in the tax rules, although the regular method may let you carry unused amounts forward. Homeowners who claim depreciation may owe tax on it when they sell. W-2 employees working remotely generally cannot take this deduction.", "Keep a floor plan, a dated photo and your bills. You can choose either method each year, so compare both."] },
      { h: "Which method should you choose?", p: ["Start with the simplified method figure, because it takes seconds: office square feet times $5. Then add up a year of housing costs and multiply by your business percentage. If the regular result is only slightly higher, the extra records may not be worth it. If it is several times higher, they usually are.", "Remember that the deduction lowers net profit, so it reduces self-employment tax as well as income tax. It applies only to the months you used the space for business, so prorate it if you started freelancing or moved partway through the year. If you move, measure the new space and calculate each home separately."] },
    ],
    faq: [
      { q: "Can renters take the home office deduction?", a: "Yes. Renters and homeowners can both qualify if the space passes the regular and exclusive use tests." },
      { q: "How much is the simplified home office deduction?", a: "It is $5 per square foot, up to 300 square feet, for a maximum of $1,500." },
    ],
  },
  {
    slug: "self-employment-tax-15-3-percent-breakdown",
    title: "Self-Employment Tax: The 15.3% Breakdown",
    short: "The 15.3% SE tax",
    description: "Where the 15.3% comes from, why only 92.35% is taxed and a worked 2027 example.",
    intro: "Self-employment tax is how people who work for themselves pay into Social Security and Medicare. It is separate from income tax, and it often surprises new freelancers because the standard deduction does not reduce it.",
    sections: [
      { h: "The two parts", p: ["The rate is 12.4% for Social Security plus 2.9% for Medicare. For 2027, Social Security applies to the first $192,300 of wages and self-employment earnings combined. Medicare applies to everything.", "An extra 0.9% Additional Medicare Tax applies to earnings above $200,000 for single and head of household filers, or $250,000 for married couples filing jointly."] },
      { h: "Why 92.35%", p: ["Employees do not pay FICA on the employer's share of the tax. To give self-employed people similar treatment, you multiply net profit by 92.35% (100% minus 7.65%) before applying the rate. If the result is under $400, no self-employment tax is due."] },
      { h: "Worked example", p: ["Suppose your Schedule C shows $50,000 of net profit."], list: ["Taxable base: $50,000 × 92.35% = $46,175.", "Social Security: $46,175 × 12.4% = $5,726.", "Medicare: $46,175 × 2.9% = $1,339.", "Total self-employment tax: about $7,065.", "Deductible half for income tax: about $3,532."] },
      { h: "Ways it can be lowered", p: ["Because the tax is figured on net profit, every legitimate business expense reduces it. Retirement contributions and the self-employed health insurance deduction reduce income tax but not self-employment tax.", "Some higher earners elect S corporation treatment, paying themselves a reasonable salary and taking the rest as distributions. Payroll costs, extra returns and state fees mean it only pays off at sufficient profit, so run it past a tax professional first."] },
      { h: "Filing", p: ["You calculate the tax on Schedule SE and file it with Form 1040. You generally must file if net self-employment earnings reach $400, even if you owe no income tax."] },
      { h: "How it interacts with a paycheck", p: ["If you also have a W-2 job, your wages count first toward the Social Security wage base. Someone with $180,000 of salary in 2027 has only $12,300 of room left for the 12.4% portion on self-employment earnings. The 2.9% Medicare portion still applies to the full self-employment base.", "The tax also builds something for you. Earnings reported this way count toward Social Security retirement and disability benefits and Medicare eligibility, so underreporting profit can reduce future benefits. Include it in your quarterly estimated payments: a freelancer who budgets only for income tax often discovers that self-employment tax is the larger of the two bills at modest income levels."] },
    ],
    faq: [
      { q: "Do I pay self-employment tax if I owe no income tax?", a: "You can. Self-employment tax generally applies once net self-employment earnings reach $400, regardless of the standard deduction." },
      { q: "Is self-employment tax deductible?", a: "Half of the Social Security and Medicare portion is deductible when figuring income tax. It does not reduce the self-employment tax itself." },
    ],
  },
];
