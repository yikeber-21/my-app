import React, { useState } from 'react'
import './Signup.css'

function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <div className="auth-page">
      <a className="auth-logo" href="/">amazon</a>
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Sign in</h1>
        <label htmlFor="email">Email or mobile phone number</label>
        <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        <button type="submit">Continue</button>
      </form>
    </div>
  )
}

export default Signup
