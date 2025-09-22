import React, { useState } from 'react'
import { useNavigate,Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
// toast.configure();

function Login() {
    const [loginData,setLoginData] = useState({email:'',password:''})
    
    const navigate = useNavigate();
    const onchangeHandel = (e)=>{
        setLoginData({...loginData,[e.target.name]:e.target.value});

    }

    const handelSubmit = async ()=>{
        const response = await fetch('http://localhost:5000/api/login',{
            method:"post",
            body:JSON.stringify(loginData),
            headers:{'Content-Type':"application/json"}
        })
        const data = await response.json();
        if(data.status=='OK'){
            toast.success("successfully login....")
            localStorage.setItem("Token",JSON.stringify(data));
            navigate('/');
        }
    }
  return (
    <div className='main-login'> <h2>Login</h2>
        <div>
            <div>
                <input className='input-box' type="text" name="email" placeholder='xyz@gmail.com...' onChange={(e)=>onchangeHandel(e)}/>
            </div>
              <div>
                <input className='input-box'type="text" name="password" placeholder='Enter password...' onChange={(e)=>onchangeHandel(e)}/>
            </div>
            <div>
                <button className='Add-button' type="button" onClick={()=>handelSubmit()}>Login</button><br/>
            <span><Link to={'/Signup'}>Signup...?</Link></span>

            </div>
        </div>
    </div>
  )
}

export default Login