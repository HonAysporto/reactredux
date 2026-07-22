import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Notfound = () => {
    let navigate = useNavigate();
  return (
    <>
    <div className='d-flex justify-content-center align-items-center flex-column'>
    <div>You are lost but has been found</div>
    <button onClick={()=>navigate('/')}>Go Home</button>
     </div>
    </>
  )
}

export default Notfound