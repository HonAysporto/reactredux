import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ProductsHeader from '../components/ProductsHeader';
import { addProductsToCarts, reduceProductsCartNo, removeProductFromCart } from '../redux/appSlice';

const Cart = () => {
    let dispatch = useDispatch();
    const products = useSelector((state)=>(state.productsCart))

  return (
    <>
    <ProductsHeader/>
    <div>
        {
            products.map((product, index)=>(
                <>
                <div className='cart_div2' key={index}>
                    <h1>{product.pname}</h1>
                    <p>{product.pprice}</p>
                    <div className='btn_div'>
                     <button onClick={()=>dispatch(reduceProductsCartNo(product))}>-</button>
                    <p> {product.pquantity}</p>
                    <button onClick={()=>dispatch(addProductsToCarts(product))}>+</button> 
                    </div>
                      <p>Price: {product.pprice * product.pquantity}</p>
                    <button className='remove_btn' onClick={()=>dispatch(removeProductFromCart(product))}>X</button>  
                </div>
 
                </>
            ))
        }
    </div>
                 <h2>
    Total: ₦{
        products.reduce((sum, product) => {
            return sum + product.pprice * product.pquantity;
        }, 0)
    }
</h2>
    </>
  )
}

export default Cart