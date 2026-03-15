import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'

export default function Landing() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-serif font-bold text-dark-text mb-4">Your skin journal.</h1>
      <p className="text-xl text-mid-grey mb-8">Understand your triggers.</p>
      <Button asChild size="lg">
        <Link to="/signup">
          Get Started — It's Free
        </Link>
      </Button>
    </div>
  )
}