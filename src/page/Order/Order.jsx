import React from 'react'
import Header from '../../Components/Header/Header'
import './Order.css'

function Order() {
  return (
    <div>
      <Header cartCount={Number(localStorage.getItem('cartCount') || 0)} />
      <main className="orders-page">
        <h1>Your Orders</h1>
        <p>You have no recent orders.</p>
      </main>
    </div>
  )
}

export default Order