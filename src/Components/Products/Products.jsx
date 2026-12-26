import React, { useEffect, useState } from "react"
import axios from "axios"
import ProductsCard from "./ProductsCard"
 import "./Products.css"

function Products({ onAddToCart }) {
    const [product, setProduct] = useState([])
  useEffect(()=>{
  axios.get('https://fakestoreapi.com/products')
  .then((res) => {
    setProduct(res.data)
   }
)
   
   .catch((err)=>{
      console.log(err)
   })
    

  }, [])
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
