import React from 'react'
import { categoryInfo } from './CategoryFullinfos'
import CategoryCard from './CategoryCard'
import './Category.css'

function Category() {
  return (
    <section className="category-grid" aria-label="Shop by category">
      {categoryInfo.map((info) => (
        <CategoryCard key={info.name} data={info} />
      ))}
    </section>
  )
}

export default Category