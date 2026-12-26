import React from 'react'
import Header from '../../Components/Header/Header'
import './Payment.css'

function Payment() {
  return (
    <div>
      <Header cartCount={Number(localStorage.getItem('cartCount') || 0)} />
      <main className="payment-page">
        <h1>Payment</h1>
        <form>
          <label htmlFor="card-name">Name on card</label>
          <input id="card-name" type="text" required />
          <label htmlFor="card-number">Card number</label>
          <input id="card-number" inputMode="numeric" required />
          <button type="submit">Continue</button>
        </form>
      </main>
    </div>
  )
}

export default Payment