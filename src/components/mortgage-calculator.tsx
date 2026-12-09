"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Field, FieldGroup, FieldTitle } from "@/components/ui/field"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import {
  computeMortgage,
  formatCurrency,
  formatCurrencyPrecise,
  formatPercent,
  shareOfTotal,
} from "@/lib/finance"

const DEFAULTS = {
  amount: 450000,
  rate: 6.5,
  term: 30,
}

export function MortgageCalculator() {
  const [amount, setAmount] = useState(DEFAULTS.amount)
  const [rate, setRate] = useState(DEFAULTS.rate)
  const [term, setTerm] = useState(DEFAULTS.term)

  const summary = computeMortgage(amount, rate, term)
  const interestShare = shareOfTotal(summary.totalInterest, summary.totalPaid)

  function reset() {
    setAmount(DEFAULTS.amount)
    setRate(DEFAULTS.rate)
    setTerm(DEFAULTS.term)
  }

  return (
    <Card className="w-full shadow-xl shadow-foreground/5">
      <CardHeader>
        <CardTitle>Mortgage repayment calculator</CardTitle>
        <CardDescription>
          Principal and interest only. Move a slider to see every number
          update.
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">Live</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <Field>
            <div className="flex items-center justify-between gap-4">
              <FieldTitle>Loan amount</FieldTitle>
              <span className="text-sm font-medium tabular-nums">
                {formatCurrency(amount)}
              </span>
            </div>
            <Slider
              id="mortgage-amount"
              value={amount}
              onValueChange={(value) => setAmount(value as number)}
              min={50000}
              max={1500000}
              step={5000}
              aria-label="Loan amount"
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Interest rate</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {rate.toFixed(1)}%
                </span>
              </div>
              <Slider
                id="mortgage-rate"
                value={rate}
                onValueChange={(value) => setRate(value as number)}
                min={1}
                max={12}
                step={0.1}
                aria-label="Interest rate"
              />
            </Field>
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Term</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {term} years
                </span>
              </div>
              <Slider
                id="mortgage-term"
                value={term}
                onValueChange={(value) => setTerm(value as number)}
                min={5}
                max={40}
                step={5}
                aria-label="Loan term in years"
              />
            </Field>
          </div>
        </FieldGroup>

        <Separator className="my-6" />

        <div className="rounded-xl bg-muted/60 p-5">
          <p className="text-sm text-muted-foreground">
            Estimated monthly payment
          </p>
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="text-4xl font-semibold tracking-tight tabular-nums">
              {formatCurrencyPrecise(summary.monthlyPayment)}
            </span>
            <span className="text-sm text-muted-foreground">/ month</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Principal and interest on a {term}-year fixed loan
          </p>

          <Separator className="my-4" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">Total interest</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums">
                {formatCurrency(summary.totalInterest)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total paid</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums">
                {formatCurrency(summary.totalPaid)}
              </p>
            </div>
          </div>

          <Progress value={interestShare} className="mt-4">
            <ProgressLabel className="text-xs">
              Interest share of payments
            </ProgressLabel>
            <ProgressValue className="text-xs">
              {() => formatPercent(interestShare)}
            </ProgressValue>
          </Progress>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Excludes taxes, insurance, and fees.
        </p>
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
      </CardFooter>
    </Card>
  )
}
