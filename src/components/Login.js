import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { fetchLogin } from './Actions/Action';
import { useDispatch, useSelector } from 'react-redux';
function Login() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    let loginData = { email: '', password: '' }
    const [loginDetails, setLoginDetails] = useState(loginData);


    const changeHandler = (e) => {
        setLoginDetails({ ...loginDetails, [e.target.name]: e.target.value })
    }

    //on submit
    const submit = (e) => {
        e.preventDefault()
        login()
        setLoginDetails(loginData)
    }

    // login 
    const login = async () => {
        const options = {
            url: 'http://localhost:5000/api/loginUser', method: {
                method: "POST",
                headers: { "Content-Type": "application/JSON" },
                body: JSON.stringify({ ...loginDetails })
            }
        }

        dispatch(fetchLogin(options))
        // alert("")
        navigate('/')
    }

    return (
        <>
            <div className='text-center'>
                <h2 style={{ fontSize: '20' }}>Enter Login Details </h2>
            </div >
            <div style={{ display: 'flex', }} className='justify-content-center text-align-center mt-3'>

                <form className='snp'>

                    <div className="form-group">
                        <label for="exampleInputEmail1">Email address</label>
                        <input type="email" name='email' value={loginDetails.email} onChange={(e) => changeHandler(e)} className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email" />
                        <small id="emailHelp" className="form-text text-muted">We'll never share your email with anyone else.</small>
                    </div>
                    <div className="form-group">
                        <label for="exampleInputPassword1">Password</label>
                        <input type="password" name='password' value={loginDetails.password} onChange={(e) => changeHandler(e)} className="form-control" id="exampleInputPassword1" placeholder="Password" />
                    </div>
                    <div className="form-group form-check">
                        <input type="checkbox" className="form-check-input" id="exampleCheck1" />
                        <label className="form-check-label" for="exampleCheck1">Remember me?</label>
                    </div>
                    <button type="button" className="btn btn-primary" onClick={(e) => submit(e)}>Submit</button>
                </form>
            </div>
        </>
    )
}

export default Login