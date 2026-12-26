import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import axios from 'axios'
import Header from '../../Components/Header/Header'
import ProductsCard from '../../Components/Products/ProductsCard'
import Loader from '../../Components/Loading/Loader'
import { producturl } from '../../Api/endpoint'
import './Result.css'

function Result() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!query) {
      setProducts([])
      setLoading(false)
      setError('')
      return
    }

    setLoading(true)
    setError('')

    axios
      .get(`${producturl}/products/category/${encodeURIComponent(query)}`)
      .then((response) => setProducts(response.data))
      .catch(() => {
        setProducts([])
        setError('Unable to load products for this category.')
      })
      .finally(() => setLoading(false))
  }, [query])

  return (
    <div>
      <Header cartCount={Number(localStorage.getItem('cartCount') || 0)} />
      <main className="result-page">
        <h1>Search results</h1>
        {query ? <p>Results for "{query}"</p> : <p>Enter a search term.</p>}
        {loading && <Loader />}
        {error && <p>{error}</p>}
        {!loading && !error && query && products.length === 0 && (
          <p>No products found.</p>
        )}
        {!loading && products.length > 0 && (
          <section className="products-grid" aria-label="Category products">
            {products.map((product) => (
              <ProductsCard
                key={product.id}
                product={product}
                onAddToCart={() => {
                  const cartCount = Number(localStorage.getItem('cartCount') || 0) + 1
                  localStorage.setItem('cartCount', String(cartCount))
                }}
              />
            ))}
          </section>
        )}
      </main>
    </div>
  )
}

export default Result