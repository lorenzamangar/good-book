import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useAuth } from '@/hooks/useAuth'

export default function Signup() {
  const navigate = useNavigate()
  const { signUp } = useAuth()
  const [form, setForm] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (form.password.length < 8) {
      toast.error('Password must be at least 8 characters')
      return
    }

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    setSubmitting(true)
    const { error } = await signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          display_name: form.displayName,
        },
      },
    })
    setSubmitting(false)

    if (error) {
      toast.error(error.message || 'Unable to create account')
      return
    }

    toast.success('Account created')
    navigate('/dashboard')
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card className="overflow-hidden">
        <div className="grid gap-0 md:grid-cols-[0.9fr_1.1fr]">
          <div className="bg-primary-green px-6 py-6 text-white sm:px-8 sm:py-8">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/80">Create your account</p>
            <h1 className="mt-3 text-fluid-2xl font-semibold text-white">Start a steadier tracking routine</h1>
            <p className="mt-4 text-sm leading-7 text-white/80">
              Set up your private journal, keep daily notes, and build the history you need to spot recurring triggers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-8 sm:py-8">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-dark-text">Display name</span>
              <Input name="displayName" value={form.displayName} onChange={handleChange} required />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-dark-text">Email</span>
              <Input name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
            </label>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-sm font-medium text-dark-text">Password</span>
                <Input
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium text-dark-text">Confirm password</span>
                <Input
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Creating account...' : 'Create Account'}
            </Button>

            <p className="text-sm leading-6 text-mid-grey">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary-green underline-offset-4 hover:underline">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </Card>
    </div>
  )
}
