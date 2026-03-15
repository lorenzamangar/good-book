import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

const benefits = [
  'Daily condition logging in under two minutes',
  'Track products, food, weather, and activities in one place',
  'See patterns across itch, redness, and dryness over time',
  'Keep private photo documentation alongside each entry',
]

const highlights = [
  { label: 'Mobile-first logging', value: '2 min' },
  { label: 'Core symptom tracking', value: '3 signals' },
  { label: 'Trigger categories', value: '4 groups' },
]

const dailySnapshot = [
  { label: 'Itch', colorClass: 'bg-itch-orange', value: '6/10', widthClass: 'w-3/5' },
  { label: 'Redness', colorClass: 'bg-redness-red', value: '5/10', widthClass: 'w-1/2' },
  { label: 'Dryness', colorClass: 'bg-dryness-tan', value: '4/10', widthClass: 'w-[45%]' },
]

export default function Landing() {
  return (
    <div className="space-y-8 md:space-y-10">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
        <Card className="hero-card overflow-hidden p-6 sm:p-8 md:p-10">
          <p className="eyebrow mb-4">Personal skin journal</p>
          <h1 className="max-w-2xl text-fluid-3xl font-bold">
            A calmer way to understand what your skin is reacting to.
          </h1>
          <p className="mt-5 max-w-xl text-fluid-base leading-7 text-mid-grey">
            Good Book turns daily check-ins into a warm, structured routine: symptoms, triggers, notes, and photos,
            all organized so patterns become obvious over time.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link to="/signup">Get Started Free</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/login">Log In</Link>
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {highlights.map((item) => (
              <span key={item.label} className="metric-chip">
                <strong className="mr-2 text-dark-text">{item.value}</strong>
                {item.label}
              </span>
            ))}
          </div>
        </Card>

        <Card className="hero-card relative overflow-hidden p-6 sm:p-8">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-light-green to-transparent" />
          <div className="relative">
            <p className="eyebrow mb-4">Today at a glance</p>
            <div className="rounded-xl bg-light-grey/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-mid-grey">Sunday, March 15</p>
                  <h2 className="mt-1 text-2xl font-semibold">Overall: 3 of 5</h2>
                </div>
                <div className="rounded-full bg-good-gold/20 px-3 py-1 text-sm font-semibold text-dark-text">Journaled</div>
              </div>

              <div className="mt-6 space-y-4">
                {dailySnapshot.map(({ label, colorClass, value, widthClass }) => (
                  <div key={label}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-medium text-dark-text">{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-2 rounded-full bg-white">
                      <div className={`h-2 rounded-full ${colorClass} ${widthClass}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {benefits.slice(0, 2).map((benefit) => (
                <div key={benefit} className="rounded-lg border border-white/60 bg-white/80 p-4 text-sm leading-6 text-mid-grey">
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {benefits.map((benefit) => (
          <Card key={benefit} className="p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-light-green text-primary-green">✓</div>
            <p className="text-fluid-sm leading-6 text-dark-text">{benefit}</p>
          </Card>
        ))}
      </section>

      <section className="hero-card p-6 sm:p-8">
        <p className="eyebrow mb-3">Built for real routines</p>
        <h2 className="section-title">Warm enough for daily use, structured enough for meaningful insights.</h2>
        <p className="mt-4 max-w-3xl text-fluid-base leading-7">
          The app is designed around evening check-ins, mobile comfort, and clear visual feedback. No medical theater,
          no clutter, just a readable journal that helps you notice what tends to make things better or worse.
        </p>
      </section>
    </div>
  )
}
