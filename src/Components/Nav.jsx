import React from 'react'
import { Link, Links, useNavigate } from 'react-router-dom'
 
 function Nav() {
  const navigate = useNavigate()
  const Logout = ()=>{
    localStorage.setItem("signup",false);
    localStorage.clear()
    navigate('/Signup')

  }
   return (
     <div className='div-nav'>
        <ul className='nav-ul'>
            <li><Link to={'/Home'}>Home</Link></li>
            <li><Link to={'/Add'}>Add</Link></li>
            <li><Link to={'/Update'}>Update</Link></li>
            
            <li><Link to={'/Profile'}>Profile</Link></li>
            {localStorage.getItem("Token")?<li><button onClick={()=>Logout()}>Logout</button></li>:<li><Link to={'/Signup'}>Signup</Link></li>}
        </ul>
     </div>
   )
 }
 
 export default Nav
