import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Calculator,
  Check,
  CircleDollarSign,
  Coins,
  GitCompare,
  House,
  Landmark,
  Lock,
  Percent,
  Smartphone,
  Sparkles,
  Table2,
  TrendingUp,
  Zap,
} from "lucide-react"

import { CompoundCalculator } from "@/components/compound-calculator"
import { MortgageCalculator } from "@/components/mortgage-calculator"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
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
import { Separator } from "@/components/ui/separator"
import {
  computeCompound,
  computeMortgage,
  formatCurrency,
} from "@/lib/finance"

const navItems = [
  { label: "Mortgage", href: "#mortgage" },
  { label: "Compound interest", href: "#compound" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
]

const valueProps = [
  {
    icon: BadgeCheck,
    title: "Free to use",
    description: "Both calculators, no account required.",
  },
  {
    icon: Lock,
    title: "Private by default",
    description: "Your numbers never leave the browser.",
  },
  {
    icon: Sparkles,
    title: "Built to explain",
    description: "See the math, not just the answer.",
  },
]

const mortgageFeatures = [
  {
    icon: Calculator,
    title: "Monthly payment, to the cent",
    description:
      "Know exactly what principal and interest will cost every month.",
  },
  {
    icon: Percent,
    title: "Total interest, exposed",
    description:
      "See what the rate really costs over the full life of the loan.",
  },
  {
    icon: Table2,
    title: "Every year accounted for",
    description:
      "Watch the balance fall and your equity build as the years pass.",
  },
  {
    icon: Zap,
    title: "What-if in real time",
    description:
      "Change the term or the rate and compare the outcome instantly.",
  },
]

const compoundFeatures = [
  {
    icon: TrendingUp,
    title: "Contributions that add up",
    description:
      "Set a monthly deposit and see how small amounts compound over time.",
  },
  {
    icon: Coins,
    title: "Growth versus your money",
    description:
      "Separate what you put in from what interest quietly adds.",
  },
  {
    icon: CircleDollarSign,
    title: "Rates you can stress-test",
    description:
      "Try conservative and optimistic returns without rebuilding a sheet.",
  },
  {
    icon: BadgeCheck,
    title: "Clarity at every horizon",
    description:
      "Stretch the timeline and watch the balance curve steepen.",
  },
]

const features = [
  {
    icon: GitCompare,
    title: "Compare scenarios",
    description: "Line up terms and rates before you commit to one.",
  },
  {
    icon: Table2,
    title: "Transparent math",
    description: "Every result comes from a formula you can follow.",
  },
  {
    icon: Lock,
    title: "Private by design",
    description: "No uploads, no accounts, no tracking spreadsheets.",
  },
  {
    icon: Smartphone,
    title: "Made for any screen",
    description: "Run the numbers from the couch or the closing table.",
  },
]

const steps = [
  {
    title: "Pick your calculator",
    description:
      "Start with a mortgage repayment or a compound interest projection.",
  },
  {
    title: "Set your numbers",
    description:
      "Drag a slider or type an amount. Rates, terms, and deposits update live.",
  },
  {
    title: "Read the whole story",
    description:
      "Get the monthly cost, total interest, and the balance years from now.",
  },
]

const faqs = [
  {
    value: "free",
    question: "Is Principal free to use?",
    answer:
      "Yes. Both calculators are free, with no account, trial, or paywall. Open the page and start adjusting numbers.",
  },
  {
    value: "mortgage-math",
    question: "How is the monthly mortgage payment calculated?",
    answer:
      "The mortgage calculator uses the standard amortization formula for principal and interest over the term you choose. Property taxes, homeowners insurance, HOA fees, and closing costs are not included, so your lender’s final figure may be higher.",
  },
  {
    value: "compound-math",
    question: "Does the compound calculator include monthly contributions?",
    answer:
      "It does. Add a starting balance, a monthly deposit, an expected annual return, and a time horizon. Interest compounds monthly, and contributions are added at the end of each month.",
  },
  {
    value: "advice",
    question: "Can I use these results to make a decision?",
    answer:
      "Treat them as planning estimates, not financial advice. Lenders, markets, and fees vary, so confirm final numbers with a qualified professional before signing or investing.",
  },
  {
    value: "privacy",
    question: "Where does my data go?",
    answer:
      "Nowhere. Both calculators run entirely in your browser. Nothing you enter is stored, uploaded, or shared.",
  },
]

const mortgagePreview = computeMortgage(450000, 6.5, 30)
const compoundPreview = computeCompound(10000, 500, 7, 25)

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Landmark className="size-4" aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-semibold tracking-tight">
              Principal
            </span>
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              size="default"
              render={<a href="#mortgage" />}
              nativeButton={false}
              className="h-9 px-3.5"
            >
              Start calculating
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-48 right-[-12%] size-[38rem] rounded-full bg-card blur-3xl"
          />
          <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
            <div className="flex flex-col items-start gap-6">
              <Badge variant="secondary">
                <Sparkles data-icon="inline-start" />
                Mortgage + compound interest, in one place
              </Badge>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tighter sm:text-5xl lg:text-6xl">
                Know the numbers before you sign.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                Principal puts the true cost of borrowing and the quiet power of
                compounding side by side. Two focused calculators, live results,
                and zero spreadsheets.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  render={<a href="#mortgage" />}
                  nativeButton={false}
                  className="h-11 px-5"
                >
                  Try the mortgage calculator
                  <ArrowRight data-icon="inline-end" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<a href="#compound" />}
                  nativeButton={false}
                  className="h-11 px-5"
                >
                  Project my savings
                  <TrendingUp data-icon="inline-end" />
                </Button>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-sm text-muted-foreground">
                {[
                  "No account needed",
                  "Updates as you type",
                  "Your numbers stay on your device",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="size-4" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Card className="relative w-full shadow-2xl shadow-foreground/10">
              <CardHeader>
                <CardTitle>Your plan at a glance</CardTitle>
                <CardDescription>
                  A snapshot of what the two calculators reveal.
                </CardDescription>
                <CardAction>
                  <Badge variant="outline">
                    <Zap data-icon="inline-start" />
                    Live preview
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="rounded-xl border bg-background p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
                        <House className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">Mortgage repayment</p>
                        <p className="text-xs text-muted-foreground">
                          $450,000 at 6.5%
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">30 yr</Badge>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-semibold tabular-nums">
                      {formatCurrency(mortgagePreview.monthlyPayment)}
                    </span>
                    <span className="text-xs text-muted-foreground">/ month</span>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Total interest</span>
                    <span className="font-medium tabular-nums">
                      {formatCurrency(mortgagePreview.totalInterest)}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border bg-background p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-8 items-center justify-center rounded-lg bg-muted">
                        <TrendingUp className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-medium">Compound growth</p>
                        <p className="text-xs text-muted-foreground">
                          $10,000 + $500/mo at 7%
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary">25 yr</Badge>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-2xl font-semibold tabular-nums">
                      {formatCurrency(compoundPreview.futureValue)}
                    </span>
                    <span className="text-xs text-muted-foreground">projected</span>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Interest earned</span>
                    <span className="font-medium tabular-nums">
                      {formatCurrency(compoundPreview.interestEarned)}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="justify-between gap-3 text-xs text-muted-foreground">
                <span>Estimates only, not advice.</span>
                <span>Principal + interest</span>
              </CardFooter>
            </Card>
          </div>
        </section>

        <section className="border-y bg-muted/30">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
            {valueProps.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-border">
                  <item.icon
                    className="size-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="mortgage" className="scroll-mt-24 py-20 lg:py-28">
          <div className="mx-auto grid w-full max-w-6xl items-start gap-12 px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <Badge variant="outline" className="w-fit">
                <House data-icon="inline-start" />
                Mortgage repayment
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                See the whole loan, not just the monthly bill.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                A mortgage is the biggest number most of us will ever type.
                Principal breaks it into the parts that matter: what you pay
                each month, what the rate adds over time, and how much of the
                loan is still standing in ten or twenty years.
              </p>
              <ul className="flex flex-col gap-5">
                {mortgageFeatures.map((feature) => (
                  <li key={feature.title} className="flex gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
                      <feature.icon
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        {feature.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {feature.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="flex items-center gap-2 text-sm font-medium">
                <Check className="size-4" aria-hidden="true" />
                Every result updates instantly in your browser.
              </p>
            </div>

            <MortgageCalculator />
          </div>
        </section>

        <section
          id="compound"
          className="scroll-mt-24 border-y bg-muted/30 py-20 lg:py-28"
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div className="order-2 lg:order-1">
              <CompoundCalculator />
            </div>
            <div className="order-1 flex flex-col gap-6 lg:order-2">
              <Badge variant="outline" className="w-fit">
                <TrendingUp data-icon="inline-start" />
                Compound interest
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Let time do more of the work.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Compounding is easy to underestimate. Principal shows the
                difference between what you contribute and what your money
                earns, so a monthly deposit becomes a number you can picture
                instead of an abstract promise.
              </p>
              <ul className="flex flex-col gap-5">
                {compoundFeatures.map((feature) => (
                  <li key={feature.title} className="flex gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background ring-1 ring-border">
                      <feature.icon
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium">
                        {feature.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {feature.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="flex items-center gap-2 text-sm font-medium">
                <Check className="size-4" aria-hidden="true" />
                Switch rates and horizons to stress-test the plan.
              </p>
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 py-20 lg:py-24">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex max-w-2xl flex-col gap-6">
              <Badge variant="outline" className="w-fit">
                <Sparkles data-icon="inline-start" />
                Why Principal
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Everything you need to decide. Nothing you don’t.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                No dashboards to configure, no accounts to create, no exports
                to hunt down. Just the numbers that move a decision.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} size="sm">
                  <CardHeader className="gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-background ring-1 ring-border">
                      <feature.icon
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </span>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section
          id="how"
          className="scroll-mt-24 border-y bg-muted/30 py-20 lg:py-24"
        >
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="flex max-w-2xl flex-col gap-6">
              <Badge variant="outline" className="w-fit">
                <Calculator data-icon="inline-start" />
                How it works
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Three steps to a clearer number.
              </h2>
            </div>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {steps.map((step, index) => (
                <div key={step.title} className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground tabular-nums">
                      {index + 1}
                    </span>
                    <Separator className="flex-1" />
                  </div>
                  <h3 className="text-lg font-medium">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="flex flex-col gap-6">
              <Badge variant="outline" className="w-fit">
                <Sparkles data-icon="inline-start" />
                FAQ
              </Badge>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Questions, answered.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                A few details about the math, the limits, and where your data
                goes.
              </p>
            </div>

            <Accordion defaultValue={["free"]} className="rounded-xl border px-4">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.value}
                  value={faq.value}
                  className="px-0"
                >
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="pb-20 lg:pb-28">
          <div className="mx-auto w-full max-w-6xl px-6">
            <Card className="relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-[-10%] size-72 rounded-full bg-background/70 blur-3xl"
              />
              <CardHeader className="relative items-center gap-4 py-14 text-center">
                <Badge variant="secondary" className="justify-self-center">
                  <Sparkles data-icon="inline-start" />
                  Ready when you are
                </Badge>
                <CardTitle className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Run the numbers. Then decide.
                </CardTitle>
                <CardDescription className="max-w-xl text-base leading-relaxed">
                  Start with the payment you would owe or the balance you could
                  build. Either way, you will leave with a clearer picture.
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex-col justify-center gap-3 py-8 sm:flex-row">
                <Button
                  size="lg"
                  render={<a href="#mortgage" />}
                  nativeButton={false}
                  className="h-11 w-full px-5 sm:w-auto"
                >
                  Calculate a mortgage
                  <ArrowRight data-icon="inline-end" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  render={<a href="#compound" />}
                  nativeButton={false}
                  className="h-11 w-full px-5 sm:w-auto"
                >
                  Project my savings
                  <ArrowUpRight data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
          <div className="flex flex-col justify-between gap-10 sm:flex-row">
            <div className="flex max-w-sm flex-col gap-3">
              <a href="#" className="flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Landmark className="size-4" aria-hidden="true" />
                </span>
                <span className="font-heading text-lg font-semibold tracking-tight">
                  Principal
                </span>
              </a>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Clear numbers for big decisions. Two focused calculators, no
                jargon, no spreadsheets.
              </p>
            </div>

            <nav aria-label="Footer" className="flex gap-12 text-sm">
              <div className="flex flex-col gap-3">
                <p className="font-medium">Calculators</p>
                <a
                  href="#mortgage"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Mortgage repayment
                </a>
                <a
                  href="#compound"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Compound interest
                </a>
              </div>
              <div className="flex flex-col gap-3">
                <p className="font-medium">Explore</p>
                <a
                  href="#features"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Features
                </a>
                <a
                  href="#how"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  How it works
                </a>
                <a
                  href="#faq"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  FAQ
                </a>
              </div>
            </nav>
          </div>

          <Separator />

          <div className="flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
            <p>© 2026 Principal. Estimates only, not financial advice.</p>
            <p>Built with Next.js and shadcn/ui.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
