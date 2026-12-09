"use client"

import { useState } from "react"
import { RotateCcw } from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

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
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Field, FieldGroup, FieldTitle } from "@/components/ui/field"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import {
  computeCompound,
  computeCompoundGrowth,
  formatCompactCurrency,
  formatCurrency,
} from "@/lib/finance"

const DEFAULTS = {
  initial: 10000,
  monthly: 500,
  rate: 7,
  years: 25,
}

const chartConfig = {
  contributions: {
    label: "Contributions",
    theme: {
      light: "var(--chart-2)",
      dark: "var(--chart-2)",
    },
  },
  interest: {
    label: "Interest earned",
    theme: {
      light: "var(--chart-4)",
      dark: "var(--chart-1)",
    },
  },
} satisfies ChartConfig

export function CompoundCalculator() {
  const [initial, setInitial] = useState(DEFAULTS.initial)
  const [monthly, setMonthly] = useState(DEFAULTS.monthly)
  const [rate, setRate] = useState(DEFAULTS.rate)
  const [years, setYears] = useState(DEFAULTS.years)

  const summary = computeCompound(initial, monthly, rate, years)
  const growthData = computeCompoundGrowth(initial, monthly, rate, years)

  function reset() {
    setInitial(DEFAULTS.initial)
    setMonthly(DEFAULTS.monthly)
    setRate(DEFAULTS.rate)
    setYears(DEFAULTS.years)
  }

  return (
    <Card className="w-full shadow-xl shadow-foreground/5">
      <CardHeader>
        <CardTitle>Compound interest calculator</CardTitle>
        <CardDescription>
          Add a starting balance and monthly contributions, then watch
          compounding do the heavy lifting.
        </CardDescription>
        <CardAction>
          <Badge variant="secondary">Live</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <FieldGroup>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Starting balance</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {formatCurrency(initial)}
                </span>
              </div>
              <Slider
                id="compound-initial"
                value={initial}
                onValueChange={(value) => setInitial(value as number)}
                min={0}
                max={100000}
                step={1000}
                aria-label="Starting balance"
              />
            </Field>
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Monthly deposit</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {formatCurrency(monthly)}
                </span>
              </div>
              <Slider
                id="compound-monthly"
                value={monthly}
                onValueChange={(value) => setMonthly(value as number)}
                min={0}
                max={5000}
                step={50}
                aria-label="Monthly deposit"
              />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Annual return</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {rate.toFixed(1)}%
                </span>
              </div>
              <Slider
                id="compound-rate"
                value={rate}
                onValueChange={(value) => setRate(value as number)}
                min={1}
                max={15}
                step={0.1}
                aria-label="Annual return"
              />
            </Field>
            <Field>
              <div className="flex items-center justify-between gap-4">
                <FieldTitle>Time horizon</FieldTitle>
                <span className="text-sm font-medium tabular-nums">
                  {years} years
                </span>
              </div>
              <Slider
                id="compound-years"
                value={years}
                onValueChange={(value) => setYears(value as number)}
                min={1}
                max={40}
                step={1}
                aria-label="Time horizon in years"
              />
            </Field>
          </div>
        </FieldGroup>

        <Separator className="my-6" />

        <div className="rounded-xl bg-muted/60 p-5">
          <p className="text-sm text-muted-foreground">
            Projected balance after {years} years
          </p>
          <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
            {formatCurrency(summary.futureValue)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Compounded monthly at {rate.toFixed(1)}% per year
          </p>

          <Separator className="my-4" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground">You contribute</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums">
                {formatCurrency(summary.contributions)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Interest earned</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums">
                {formatCurrency(summary.interestEarned)}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-xs font-medium">Balance over time</p>
            <ChartContainer
              config={chartConfig}
              className="mt-2 aspect-auto h-56 w-full"
            >
              <AreaChart
                accessibilityLayer
                data={growthData}
                margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="year"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={24}
                  tickFormatter={(value) => `${value}y`}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={4}
                  width={46}
                  tickFormatter={(value) =>
                    formatCompactCurrency(Number(value))
                  }
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      indicator="dot"
                      valueFormatter={(value) => formatCurrency(Number(value))}
                      labelFormatter={(value, payload) => {
                        const point = payload?.[0]?.payload as
                          | { year?: number }
                          | undefined

                        return `Year ${point?.year ?? value}`
                      }}
                    />
                  }
                />
                <Area
                  dataKey="contributions"
                  name="Contributions"
                  type="monotone"
                  stackId="growth"
                  stroke="var(--color-contributions)"
                  fill="var(--color-contributions)"
                  fillOpacity={0.35}
                />
                <Area
                  dataKey="interest"
                  name="Interest earned"
                  type="monotone"
                  stackId="growth"
                  stroke="var(--color-interest)"
                  fill="var(--color-interest)"
                  fillOpacity={0.6}
                />
                <ChartLegend content={<ChartLegendContent />} />
              </AreaChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          Estimates only. Returns are not guaranteed.
        </p>
        <Button variant="ghost" size="sm" onClick={reset}>
          <RotateCcw data-icon="inline-start" />
          Reset
        </Button>
      </CardFooter>
    </Card>
  )
}
