import React from 'react'

const DisplayProducts = () => {

    
  return (
    <>
         <div>
            {/* Display Products */}
            {allProducts.map((product, index)=>(
                <div className='product_div'>
                    <h1>{product.pname}</h1>
                    <h1>{product.pprice}</h1>
                    <p>{product.pquantity}</p>
                </div>
            ))}
        </div>
    </>
  )
}

export default DisplayProducts