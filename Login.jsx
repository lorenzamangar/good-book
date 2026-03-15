import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'

export default function Login() {
  const navigate = useNavigate()
  const { signIn } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    const { error } = await signIn(form)
    setSubmitting(false)

    if (error) {
      toast.error(error.message || 'Incorrect email or password')
      return
    }

    toast.success('Welcome back')
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-xl">
      <Card className="overflow-hidden">
        <div className="border-b border-light-green bg-light-green/60 px-6 py-5 sm:px-8">
          <p className="eyebrow mb-2">Welcome back</p>
          <h1 className="text-fluid-2xl font-semibold">Log in to your journal</h1>
          <p className="mt-2 text-fluid-sm">Pick up where you left off and continue tracking your skin day by day.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-8 sm:py-8">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-dark-text">Email</span>
            <Input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-dark-text">Password</span>
            <Input
              name="password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </label>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? 'Logging in...' : 'Log In'}
          </Button>

          <p className="text-sm leading-6 text-mid-grey">
            Need an account?{' '}
            <Link to="/signup" className="font-medium text-primary-green underline-offset-4 hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </Card>
    </div>
  )
}
