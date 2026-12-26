import React, { useState } from 'react'
import Header from '../../Components/Header/Header'
import './Cart.css'

function Cart() {
  const [cartCount, setCartCount] = useState(() =>
    Number(localStorage.getItem('cartCount') || 0)
  )

  const clearCart = () => {
    localStorage.setItem('cartCount', '0')
    setCartCount(0)
  }

  return (
    <div className="cart-page">
      <Header cartCount={cartCount} />
      <main className="cart-layout">
        <section className="cart-panel">
          <h1>Shopping Cart</h1>
          {cartCount > 0 ? (
            <>
              <p>{cartCount} item{cartCount === 1 ? '' : 's'} in your cart.</p>
              <button type="button" onClick={clearCart}>Clear cart</button>
            </>
          ) : (
            <p>Your Amazon cart is empty.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default Cart