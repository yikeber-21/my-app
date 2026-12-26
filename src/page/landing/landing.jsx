import React from 'react'
import Layout from '../../Components/Layout/Layout'
import Carousel from '../../Components/Carousel/Carousel'
import Category from '../../Components/Category/Category'
import Products from '../../Components/Products/Products'

function landing() {
  return (
   <Layout>
    <Carousel/>
    <Category/>
    <Products/>
   </Layout>
  )
}

export default landing
