import React from 'react'
import Button from './Button'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='navbar'>
        <h1 className='fw-bold'>RE<span>ACT</span></h1>

        <div className='d-flex gap-3'>
            <Link to={'/'}>Home</Link>
            <Link to={'/contact'}>Contact</Link>
            <Link to={'/services'}>Services</Link>
        </div>

        <div className='d-flex gap-1'>
        <Button/>
        <Button/>
        </div>
      
    </nav>
  )
}

export default Navbar