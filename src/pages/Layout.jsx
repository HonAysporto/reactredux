import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className=' d-flex '>
        <div className='bg-primary w-50'>
            Sidebar

            <div className='d-flex flex-column gap-3'>
            <Link to={'/'}>Home</Link>
            <Link to={'/contact'}>Contact</Link>
            <Link to={'/services'}>Services</Link>
        </div>
        </div>

        <div>
            <Outlet/>
        </div>
    </div>
  )
}

export default Layout