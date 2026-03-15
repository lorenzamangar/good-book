import { Link } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/hooks/useAuth'

const recentEntries = [
  { date: 'Mar 14', overall: '★★★★', note: 'Hydrating day', photo: true },
  { date: 'Mar 13', overall: '★★★', note: 'Hot shower logged', photo: false },
  { date: 'Mar 12', overall: '★★★★★', note: 'Low irritation', photo: false },
]

const quickStats = [
  { label: '7-day itch average', value: '5.2' },
  { label: '7-day redness average', value: '4.6' },
  { label: '7-day dryness average', value: '4.1' },
  { label: 'Top logged variable', value: 'Hot Shower' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const displayName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || 'there'

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-light-green bg-light-green/70 px-6 py-5 sm:px-8">
            <p className="eyebrow mb-2">Dashboard</p>
            <h1 className="text-fluid-2xl font-semibold">Good evening, {displayName}.</h1>
            <p className="mt-2 text-fluid-sm">Your journal is set up for quick check-ins and longer-term pattern spotting.</p>
          </div>

          <div className="space-y-6 px-6 py-6 sm:px-8">
            <div className="rounded-xl bg-light-grey/80 p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-mid-grey">Today</p>
                  <h2 className="mt-1 text-2xl font-semibold">How is your skin today?</h2>
                  <p className="mt-2 text-sm leading-6">No entry has been recorded yet for today. Start with a fast check-in.</p>
                </div>
                <Button asChild size="lg">
                  <Link to="/log/new">Log Today</Link>
                </Button>
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <h3 className="section-title text-xl">Recent entries</h3>
                <Link to="/history" className="text-sm font-medium text-primary-green">
                  View logbook
                </Link>
              </div>

              <div className="space-y-3">
                {recentEntries.map((entry) => (
                  <Link
                    key={entry.date}
                    to="/history"
                    className="flex items-center justify-between gap-4 rounded-xl border border-white/70 bg-white px-4 py-4 shadow-card transition hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="text-sm font-medium text-mid-grey">{entry.date}</div>
                      <div className="mt-1 text-base font-semibold text-dark-text">{entry.overall}</div>
                      <div className="mt-1 text-sm text-mid-grey">{entry.note}</div>
                    </div>
                    <div className="rounded-full bg-light-green px-3 py-1 text-sm font-medium text-primary-green">
                      {entry.photo ? 'Photo' : 'Notes'}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          {quickStats.map((stat) => (
            <Card key={stat.label} className="p-5">
              <p className="text-sm font-medium text-mid-grey">{stat.label}</p>
              <p className="mt-2 text-3xl font-serif font-semibold text-dark-text">{stat.value}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ['Products', 'Pin the soaps, lotions, and detergents you reuse often.'],
          ['Food & drink', 'Log meals or ingredients that may correlate with flare-ups.'],
          ['Environment', 'Record humidity, pollen, heat, and other outside conditions.'],
        ].map(([title, description]) => (
          <Card key={title} className="p-5">
            <p className="eyebrow mb-3">{title}</p>
            <p className="text-base leading-7 text-dark-text">{description}</p>
          </Card>
        ))}
      </section>
    </div>
  )
}
