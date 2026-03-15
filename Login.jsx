import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <div>
      <h1 className="text-2xl font-serif font-bold text-dark-text mb-4">Login</h1>
      <p>Login form will be here.</p>
      <Link to="/signup" className="text-primary-green">Don't have an account? Sign up</Link>
    </div>
  )
}