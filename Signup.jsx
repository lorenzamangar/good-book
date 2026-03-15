import { Link } from 'react-router-dom'

export default function Signup() {
  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-dark-text mb-4">Create Account</h1>
      <p>Signup form will be here.</p>
      <Link to="/login" className="text-primary-green">Already have an account? Log in</Link>
    </div>
  )
}