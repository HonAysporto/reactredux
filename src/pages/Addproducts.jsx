import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { addProductsToCarts } from '../redux/appSlice'
import ProductsHeader from '../components/ProductsHeader'

const Addproducts = () => {
    const [pname, setpname] = useState('')
    const [pprice, setpprice] = useState(0)
    const [pquantity, setpquantity] = useState()
    const [allProducts, setallProducts] = useState([])

    let dispatch = useDispatch()

    useEffect(()=>{
      const savedProducts = JSON.parse(localStorage.getItem('allProducts')) || [];
         setallProducts(savedProducts);
}, [])


    const submit = () => {
        let product = {pname, pprice, pquantity, pid:allProducts.length + 1};
        const newProducts = [product, ...allProducts]
        setallProducts(newProducts)
        localStorage.setItem('allProducts', JSON.stringify(newProducts));
        
    }
  return (
    <>
    <ProductsHeader/>
    <div>
        <div>
            <input type="text" placeholder='Product name' onChange={(e)=>setpname(e.target.value)}/>
            <input type="text" placeholder='Product price' onChange={(e)=>setpprice(e.target.value)}/>
            <button onClick={submit}>Submit</button>
        </div>

        <div>
            {/* Display Products */}
            {allProducts.map((product, index)=>(
                <div key={index} className='product_div'>
                    <h1>{product.pname}</h1>
                    <h1>{product.pprice}</h1>
                    <button onClick={()=>dispatch(addProductsToCarts(product))}>+</button>
                </div>
            ))}
        </div>
    </div>
    </>
  )
}

export default Addproducts