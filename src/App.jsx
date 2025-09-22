import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import Nav from './Components/Nav'
import Update from './Components/Update'
import Logout from './Components/Logout'
import Profile from './Components/Profile'
import Footer from './Components/Footer'
import Signup from './Components/Signup'
import Login from './Components/Login'

import AddProducts from './Components/AddProducts'
function App() {
  return (
    <>
    <div className='wraper'>
       <Nav/>
      <div className='content'>
        <Routes>
          <Route path='/Produts' element={<Home/>}/>
          <Route path='/AddProduct' element={<AddProducts/>}/>
          <Route path='/Update' element={<Update/>}/>
          <Route path='/Logout' element={<Logout/>}/>
          <Route path='/Profile' element={<Profile/>}/>
          <Route path='/Signup' element = {<Signup/>}/>
          <Route path='/login' element = {<Login/>}/>
        </Routes>
        </div>
        <Footer/>
          
      </div>
        
     </>
  )
}

export default App
