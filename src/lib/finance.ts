export type MortgageSummary = {
  monthlyPayment: number
  totalInterest: number
  totalPaid: number
  months: number
}

export type CompoundSummary = {
  futureValue: number
  contributions: number
  interestEarned: number
  months: number
}

export type CompoundGrowthPoint = {
  year: number
  contributions: number
  interest: number
  balance: number
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})

const preciseCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const percentFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 0,
})

const compactCurrencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 0,
})

export function formatCurrency(value: number) {
  return currencyFormatter.format(Number.isFinite(value) ? value : 0)
}

export function formatCurrencyPrecise(value: number) {
  return preciseCurrencyFormatter.format(Number.isFinite(value) ? value : 0)
}

export function formatPercent(value: number) {
  return `${percentFormatter.format(Number.isFinite(value) ? value : 0)}%`
}

export function formatCompactCurrency(value: number) {
  return compactCurrencyFormatter.format(Number.isFinite(value) ? value : 0)
}

/**
 * Standard amortized mortgage payment (principal + interest only).
 */
export function computeMortgage(
  principal: number,
  annualRate: number,
  years: number
): MortgageSummary {
  const months = Math.max(1, Math.round(years * 12))
  const monthlyRate = annualRate / 100 / 12

  const monthlyPayment =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))

  const totalPaid = monthlyPayment * months

  return {
    monthlyPayment,
    totalInterest: totalPaid - principal,
    totalPaid,
    months,
  }
}

/**
 * Projected balance after a given number of years of an amortized loan.
 */
export function mortgageBalanceAtYear(
  principal: number,
  annualRate: number,
  years: number,
  atYear: number
) {
  const { monthlyPayment, months } = computeMortgage(
    principal,
    annualRate,
    years
  )
  const monthlyRate = annualRate / 100 / 12
  const paidMonths = Math.min(Math.max(0, Math.round(atYear * 12)), months)

  if (monthlyRate === 0) {
    return Math.max(0, principal - monthlyPayment * paidMonths)
  }

  const growth = Math.pow(1 + monthlyRate, paidMonths)
  const balance =
    principal * growth - monthlyPayment * ((growth - 1) / monthlyRate)

  return Math.max(0, balance)
}

/**
 * Compound growth with monthly compounding and optional monthly contributions
 * made at the end of each month.
 */
export function computeCompound(
  initial: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): CompoundSummary {
  const months = Math.max(1, Math.round(years * 12))
  const monthlyRate = annualRate / 100 / 12

  const growth = Math.pow(1 + monthlyRate, months)

  const futureValue =
    monthlyRate === 0
      ? initial + monthlyContribution * months
      : initial * growth + monthlyContribution * ((growth - 1) / monthlyRate)

  const contributions = initial + monthlyContribution * months

  return {
    futureValue,
    contributions,
    interestEarned: futureValue - contributions,
    months,
  }
}

/**
 * Year-by-year projection used by the growth chart. Contributions and interest
 * are split so they can be stacked into the total balance.
 */
export function computeCompoundGrowth(
  initial: number,
  monthlyContribution: number,
  annualRate: number,
  years: number
): CompoundGrowthPoint[] {
  return Array.from({ length: years + 1 }, (_, year) => {
    const contributions = initial + monthlyContribution * 12 * year
    const balance =
      year === 0
        ? initial
        : computeCompound(initial, monthlyContribution, annualRate, year)
            .futureValue

    return {
      year,
      contributions,
      interest: Math.max(0, balance - contributions),
      balance,
    }
  })
}

export function shareOfTotal(part: number, total: number) {
  if (total <= 0) {
    return 0
  }

  return Math.min(100, Math.max(0, (part / total) * 100))
}
