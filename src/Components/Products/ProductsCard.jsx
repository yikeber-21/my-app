import React, { useEffect, useState } from 'react'
import Rating from '@mui/material/Rating'
import CurencyFormat from '../CurencyFormat/CurencyFormat'

function ProductsCard({ product, onAddToCart }) {
    const {id,title,image,rating,price} =product
    const [added, setAdded] = useState(false)

    useEffect(() => {
      if (!added) return undefined
      const timer = window.setTimeout(() => setAdded(false), 1200)
      return () => window.clearTimeout(timer)
    }, [added])

    const handleAddToCart = () => {
      onAddToCart(product)
      setAdded(true)
    }

  return (
    <article className="product-card">
      <a className="product-card__link" href={`/product/${id}`}>
        <img className="product-card__image" src={image} alt={title} loading="lazy" />
        <div className="product-card__details">
          <h2 className="product-card__title">{title}</h2>
          <div className="product-card__rating">
            <Rating value={rating?.rate ?? 0} precision={0.1} readOnly size="small" />
            <small>{rating?.count ?? 0}</small>
          </div>
          <div className="product-card__price">
            <CurencyFormat Amount={price} />
          </div>
        </div>
      </a>
      <button
        className={`product-card__add-button${added ? ' is-added' : ''}`}
        type="button"
        onClick={handleAddToCart}
        aria-live="polite"
      >
        {added ? 'Added!' : 'Add to cart'}
      </button>
    </article>
  )
}

export default ProductsCard
