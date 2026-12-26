import React from 'react'
import { Link } from 'react-router-dom'

function CategoryCard({ data }) {
  const categoryName = encodeURIComponent(data.name)

  return (
    <article className="category-card">
      <Link
        className="category-card__link"
        to={`/search?q=${categoryName}`}
        aria-label={`Shop ${data.title}`}
      >
        <h2 className="category-card__title">{data.title}</h2>
        <img
          className="category-card__image"
          src={data.imgLink}
          alt={data.title}
          loading="lazy"
        />
        <span className="category-card__action">Shop now</span>
      </Link>
    </article>
  )
}

export default CategoryCard
