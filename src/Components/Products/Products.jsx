import React, { useEffect, useState } from "react"
import axios from "axios"
import ProductsCard from "./ProductsCard"
import Loader from "../Loading/Loader"
 import "./Products.css"

function Products({ onAddToCart }) {
  const [product, setProduct] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
  axios.get('https://fakestoreapi.com/products')
  .then((res) => setProduct(res.data))
  .catch((err)=>{
      console.log(err)
      setProduct([])
   })
  .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader />

  return (
    <section className="products-grid" aria-label="Products">
        {
            product.map((singleProduct) => {
            return <ProductsCard product={singleProduct} onAddToCart={onAddToCart} key={singleProduct.id} />
        })
        }
    </section>
  )
}

export default Products
