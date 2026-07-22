import React from 'react'
import { useSelector } from 'react-redux'
import {Link, Navigate, useNavigate } from 'react-router-dom'

const ProductsHeader = () => {
    const navigate = useNavigate()
    const cart = useSelector((state)=>(state.productsCart))
    const cartNo = cart.length
  return (
    <div className='header_div'>
        <h1>Products Store</h1>
        <Link className='link' to='/addproducts'>Add Product</Link>
        <div className='cart_div'>
            <button onClick={()=>navigate('/cart')}>Cart</button>
            <span>{cartNo}</span>
        </div>
    </div>
  )
}

export default ProductsHeader