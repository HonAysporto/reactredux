import { Navigate, Route, Routes } from "react-router-dom"
import Services from "./pages/Services"
import Home from "./pages/Home"
import Navber from './components/Navbar'
import Contact from "./pages/Contact"
import Notfound from "./pages/Notfound"
import Profile from "./pages/Profile"
import Effects from "./pages/Effects"
import Layout from "./pages/Layout"
import Addproducts from "./pages/Addproducts"
import Cart from "./pages/Cart"


function App() {
 
  return (
    <>
   {/* <Navber/> */}
      <Routes>
        <Route element={<Layout/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/effect" element={<Effects/>}/>
        <Route path="/spcontact" element={<Navigate to={'/contact'}/>}/>
        <Route path="/profile/:username" element={<Profile/>}/>
        </Route>
         <Route path="/addproducts" element={<Addproducts/>}/>
         <Route path="/cart" element={<Cart/>}/>
        <Route path="*" element={<Notfound/>}/>
      </Routes>
    </>

  )
}

export default App
