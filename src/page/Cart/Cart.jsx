import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import CurrencyFormat from '../../Components/CurencyFormat/CurencyFormat'
import { clearCartItems, getCartItems, removeCartItem } from '../../Api/cart'
import './Cart.css'

function Cart() {
  const [cartItems, setCartItems] = useState(() => getCartItems())
  const navigate = useNavigate()

  const clearCart = () => {
    setCartItems(clearCartItems())
  }

  const removeItem = (index) => {
    setCartItems(removeCartItem(index))
  }

  const total = cartItems.reduce((sum, product) => sum + Number(product.price || 0), 0)

  return (
    <div className="cart-page">
      <Header cartCount={cartItems.length} />
      <main className="cart-layout">
        <section className="cart-panel">
          <h1>Shopping Cart</h1>
          {cartItems.length > 0 ? (
            <>
              <p>{cartItems.length} item{cartItems.length === 1 ? '' : 's'} in your cart.</p>
              <div className="cart-items">
                {cartItems.map((product, index) => (
                  <article className="cart-item" key={`${product.id}-${index}`}>
                    <img src={product.image} alt={product.title} />
                    <div>
                      <h2>{product.title}</h2>
                      <CurrencyFormat Amount={product.price} />
                    </div>
                    <button type="button" onClick={() => removeItem(index)}>Remove</button>
                  </article>
                ))}
              </div>
              <p className="cart-total">
                Subtotal: <strong><CurrencyFormat Amount={total} /></strong>
              </p>
              <div className="cart-actions">
                <button type="button" className="checkout-button" onClick={() => navigate('/payment')}>
                  Proceed to checkout 
                </button>
                <button type="button" onClick={clearCart}>Clear cart</button>
              </div>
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