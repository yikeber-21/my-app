import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Header from '../../Components/Header/Header'
import CurencyFormat from '../../Components/CurencyFormat/CurencyFormat'
import Loader from '../../Components/Loading/Loader'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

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
        <Header cartCount={Number(localStorage.getItem('cartCount') || 0)} />
        <Loader />
      </div>
    )
  }
  if (!product) return <p className="detail-status">Product not found.</p>

  return (
    <div>
      <Header cartCount={Number(localStorage.getItem('cartCount') || 0)} />
      <main className="product-detail">
        <img src={product.image} alt={product.title} />
        <section>
          <h1>{product.title}</h1>
          <CurencyFormat Amount={product.price} />
          <p>{product.description}</p>
        </section>
      </main>
    </div>
  )
}

export default ProductDetail