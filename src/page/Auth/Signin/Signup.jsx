import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { ClipLoader } from 'react-spinners'
import { auth } from '../../../Utility/firebases'
import './Signup.css'

const getAuthErrorMessage = (error) => {
  switch (error.code) {
    case 'auth/email-already-in-use':
      return 'An account already exists for this email.'
    case 'auth/invalid-credential':
    case 'auth/invalid-email':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'The email or password is incorrect.'
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.'
    case 'auth/operation-not-allowed':
      return 'Email/password sign-in is disabled in Firebase.'
    case 'auth/network-request-failed':
      return 'Unable to reach Firebase. Check your connection.'
    default:
      return 'Authentication failed. Please try again.'
  }
}

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState({
    signin: false,
    signup: false
  })
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Enter your email and password.')
      return
    }

    setLoading((current) => ({ ...current, signin: true }))

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password)
      navigate('/', { replace: true })
    } catch (signInError) {
      setError(getAuthErrorMessage(signInError))
    } finally {
      setLoading((current) => ({ ...current, signin: false }))
    }
  }

  const handleCreateAccount = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Enter your email and password to create an account.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setLoading((current) => ({ ...current, signup: true }))
    try {
      await createUserWithEmailAndPassword(auth, email.trim(), password)
      navigate('/', { replace: true })
    } catch (createError) {
      setError(getAuthErrorMessage(createError))
    } finally {
      setLoading((current) => ({ ...current, signup: false }))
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
        <button type="submit" disabled={loading.signin || loading.signup} name="signin">
          {loading.signin ? (
            <>
              <ClipLoader size={16} color="#c92222" />
              {' Signing in...'}
            </>
          ) : 'Sign in'}
        </button>
         <p className="auth-agreement">
        By continuing, you agree to use this Amazon clone for demonstration only.
      </p>
        <button
        type="button"
        className="create-account-button"
        name="signup"
        onClick={handleCreateAccount}
        disabled={loading.signin || loading.signup}
      >
        Create your Amazon account
      </button>

      </form>
     
     
    
    </div>
  )
}

export default Signup
