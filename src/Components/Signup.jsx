import React,{useState} from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
function Signup() {

    
    const [inputData, setInputData] = useState(
        {
            firstname:'',
            lastname:'',
            email: '',
            contactno:'',
            password:''
        }
    );
    const navigate = useNavigate()
    const onChange = (e)=>{
        setInputData({...inputData,[e.target.name]:e.target.value})
        // console.log(inputData   )
    }
    const handelSubmit  = async()=>{
        const response = await fetch('http://localhost:5000/api/signup',{
            method:"post",
            body:JSON.stringify(inputData),
            headers:{
                'Content-Type':'application/json'
            }
        });
        const data = await response.json();
        localStorage.setItem("signup",false)
        if(data){
            localStorage.setItem("signup",true)
            toast.success("Signup successfully...!")
            navigate('/login');

        }
    }

  return (
    <>
    <div className='main-form-div'>
        <h2> Signup form </h2>
        <form >
            <div>
                {/* <label>FirstName : </label> */}
                <input className='input-box' type="text" name="firstname" value={inputData.firstname} onChange={(e)=>onChange(e)} placeholder='FirstName...' />
            </div>
            <div>
                {/* <label>LastName : </label> */}
                <input className='input-box' type="text" name="lastname" value={inputData.lastname} onChange={(e)=>onChange(e)}placeholder='LastName...' />
            </div>
            <div>
                {/* <label>Email : </label> */}
                <input className='input-box' type="text" name="email" value={inputData.email} onChange={(e)=>onChange(e)} placeholder='xyz@gmail.com...' />
            </div>
            <div>
                {/* <label>Contact NO : </label> */}
                <input className='input-box' type="number" name="contactno" value={inputData.contactno} onChange={(e)=>onChange(e)} placeholder='+91-38376362...' />
            </div>
            <div>
                <input className='input-box' type="password" name="password" value={inputData.password} onChange={(e)=>onChange(e)} placeholder='Enter password...' />
            </div>
            <div>
                <button  className="login-btn"type="button" onClick={()=>handelSubmit()}>Signup</button><br/>
                <span><Link to={'/login'}>Login...?</Link></span>
            </div>
        </form>
    </div>
    </>
  )
}

export default Signup