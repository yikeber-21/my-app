import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import CurencyFormat from '../../Components/CurencyFormat/CurencyFormat'
import Loader from '../../Components/Loading/Loader'
import { addCartItem, getCartItems } from '../../Api/cart'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [cartItems, setCartItems] = useState(() => getCartItems())

  useEffect(() => {
    setLoading(true)
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => setProduct(response.data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div>
        <Header cartCount={cartItems.length} />
        <Loader />
      </div>
    )
  }
  if (!product) return <p className="detail-status">Product not found.</p>

  return (
    <div>
      <Header cartCount={cartItems.length} />
      <main className="product-detail">
        <img src={product.image} alt={product.title} />
        <section>
          <h1>{product.title}</h1>
          <CurencyFormat Amount={product.price} />
          <p>{product.description}</p>
          <button
            className="product-detail__add-button"
            type="button"
            onClick={() => setCartItems(addCartItem(product))}
          >
            Add to cart
          </button>
        </section>
      </main>
    </div>
  )
}

export default ProductDetail