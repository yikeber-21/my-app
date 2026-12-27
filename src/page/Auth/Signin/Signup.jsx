import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../../Utility/firebase'
import './Signup.css'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (signInError) {
      setError(signInError.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateAccount = async () => {
    setError('')

    if (!email || !password) {
      setError('Enter your email and password to create an account.')
      return
    }

    setLoading(true)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
    } catch (createError) {
      setError(createError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <Link className="auth-logo" to="/" aria-label="Amazon home">
        amazon
      </Link>
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Sign in</h1>
        <label htmlFor="email">Email or mobile phone number</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Continue'}
        </button>
         <p className="auth-agreement">
        By continuing, you agree to use this Amazon clone for demonstration only.
      </p>
        <button
        type="button"
        className="create-account-button"
        onClick={handleCreateAccount}
        disabled={loading}
      >
        Create your Amazon account
      </button>

      </form>
     
     
    
    </div>
  )
}

export default Signup
