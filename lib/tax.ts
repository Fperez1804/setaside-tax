// Tax year 2027 federal figures (Rev. Proc. 2026-35; SSA wage base announced Oct. 2026).
export const SS_WAGE_BASE = 192_300;
export const MILEAGE_RATE = 0.765;

export const STATUSES = { single: "Single", mfj: "Married filing jointly", hoh: "Head of household" } as const;
export type Status = keyof typeof STATUSES;

const RATES = [0.1, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
const FEDERAL: Record<Status, { deduction: number; floors: number[]; qbiStart: number; qbiRange: number; medicareAt: number }> = {
  single: { deduction: 16_600, floors: [0, 12_800, 52_025, 109_125, 208_325, 264_550, 661_375], qbiStart: 208_300, qbiRange: 75_000, medicareAt: 200_000 },
  mfj: { deduction: 33_200, floors: [0, 25_600, 104_050, 218_250, 416_650, 529_100, 793_650], qbiStart: 416_600, qbiRange: 150_000, medicareAt: 250_000 },
  hoh: { deduction: 24_925, floors: [0, 18_250, 69_650, 109_100, 208_300, 264_550, 661_350], qbiStart: 208_300, qbiRange: 75_000, medicareAt: 200_000 },
};

export function incomeTax(taxable: number, status: Status) {
  const { floors } = FEDERAL[status];
  return floors.reduce((sum, floor, i) => sum + Math.max(0, Math.min(taxable, floors[i + 1] ?? Infinity) - floor) * RATES[i], 0);
}

export function calc1099(gross: number, expenses: number, stateRate: number, status: Status) {
  const f = FEDERAL[status];
  const net = Math.max(0, gross - expenses);
  const base = net * 0.9235;
  // Net SE earnings under $400 owe no SE tax.
  const seBase = base >= 400 ? base : 0;
  const socialSecurity = Math.min(seBase, SS_WAGE_BASE) * 0.124;
  const medicare = seBase * 0.029;
  const addlMedicare = Math.max(0, seBase - f.medicareAt) * 0.009;
  const seTax = socialSecurity + medicare + addlMedicare;
  const halfSe = (socialSecurity + medicare) / 2;
  const agi = Math.max(0, net - halfSe);
  const beforeQbi = Math.max(0, agi - f.deduction);
  // shortcut: phases QBI out fully above the threshold (service-business rule); model wages/property if non-service users need it.
  const qbiShare = Math.min(1, Math.max(0, 1 - (beforeQbi - f.qbiStart) / f.qbiRange));
  const qbi = 0.2 * Math.min(agi, beforeQbi) * qbiShare;
  const taxable = beforeQbi - qbi;
  const federal = incomeTax(taxable, status);
  // shortcut: one planning rate on AGI, not each state's brackets and deductions.
  const state = agi * stateRate;
  const total = seTax + federal + state;
  return {
    gross, expenses, net, seBase, socialSecurity, medicare, addlMedicare, seTax, halfSe, qbi, taxable, federal, state, total,
    takeHome: gross - expenses - total,
    setAside: gross > 0 ? Math.min(100, Math.ceil((total / gross) * 100)) : 0,
  };
}

export function calcW2(salary: number, stateRate: number, status: Status) {
  const f = FEDERAL[status];
  const fica = Math.min(salary, SS_WAGE_BASE) * 0.062 + salary * 0.0145 + Math.max(0, salary - f.medicareAt) * 0.009;
  const federal = incomeTax(Math.max(0, salary - f.deduction), status);
  const state = salary * stateRate;
  const total = fica + federal + state;
  return { fica, federal, state, total, takeHome: salary - total };
}

/** Smallest 1099 gross whose take-home (after expenses and tax) reaches `target`. */
export function grossFor(target: number, expenses: number, stateRate: number, status: Status) {
  if (target <= 0) return expenses;
  let lo = expenses;
  let hi = expenses + target * 4 + 10_000;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (calc1099(mid, expenses, stateRate, status).takeHome < target) lo = mid;
    else hi = mid;
  }
  return hi;
}

export const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
