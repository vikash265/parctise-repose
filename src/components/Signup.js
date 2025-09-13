import React, { useState,useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { fetchData } from './Actions/Action';
import { useDispatch, useSelector } from 'react-redux';
function Signup() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    let signupData = { fullname: '', email: '', contactno: '', password: '', confirmpassword: "" }
    const [signupDatas, setSignupDatas] = useState(signupData);
    const responseData = useSelector((state) => state.AddToCart.Signup)

    const changeHandler = (e) => {
        setSignupDatas({ ...signupDatas, [e.target.name]: e.target.value })

    }

    const changeHandlerImage = (e) => {
        setSignupDatas({ ...signupDatas, [e.target.name]: [window.URL.createObjectURL(e.target.files[0])] })

    }

    const submit = async (e) => {
        e.preventDefault()
        signup()
        if (responseData.status == true) {
            navigate("/login")
        }
        setSignupDatas(signupData)
    }

    const signup = async () => {
        const data = {
            url: 'http://localhost:5000/api/createUser', method: {
                method: "POST",
                headers: { "Content-Type": "application/JSON" },
                body: JSON.stringify({ ...signupDatas })
            }
        }
        dispatch(fetchData(data))


    }

    useEffect(() => {
        signup()


    }, [dispatch])

    return (
        <>
            <div className='text-center'>
                <h2 style={{ fontSize: '20' }}>Enter Signup Details </h2>
            </div>
            <div style={{ display: 'flex' }} className='justify-content-center text-align-center mt-3 '>

                <form className='snp'>
                    <div className="form-group">

                        <div className='d-flex'>
                            <img src={signupDatas.profile ? signupDatas.profile : './avtar.png'} className='profileImage' alt="" style={{ width: '7rem', height: '7rem', borderRadius: '4rem', border: '1px solid' }} />
                            <label  >Profile Image</label>
                            <input type="file" name='profile' onChange={(e) => changeHandlerImage(e)} className="form-control align-item-right justify-content-right profileinput" id="exampleInputEmail1ssss" aria-describedby=" sss" placeholder="select profile image" />
                        </div>


                    </div>
                    <div className="form-group">
                        <label  >Full Name</label>
                        <input type="text" name='fullname' onChange={(e) => changeHandler(e)} value={signupDatas.fullname} className="form-control" id="exampleInputEmail1ss" aria-describedby="emailHelp" placeholder="Enter Full Name" />

                    </div>
                    <div className="form-group" style={{ width: '290px' }}>
                        <label  >Email address</label>
                        <input type="email" name="email" className="form-control" onChange={(e) => changeHandler(e)} value={signupDatas.email} id="exampleInputEmails1" aria-describedby="emailHelp" placeholder="Enter email" />

                    </div>
                    <div className="form-group">
                        <label  >Contact No</label>
                        <input type="number" name='contactno' onChange={(e) => changeHandler(e)} value={signupDatas.contactno} className="form-control" id="exampleInputContact No1" placeholder="Contact No" />
                    </div>
                    <div className="form-group">
                        <label  >Password</label>
                        <input type="password" name='password' onChange={(e) => changeHandler(e)} value={signupDatas.password} className="form-control" id="exampleInputPassword1" placeholder="Password" />
                    </div>
                    <div className="form-group">
                        <label  >Confirm Password</label>
                        <input type="password" name='confirmpassword' onChange={(e) => changeHandler(e)} value={signupDatas.confirmpassword} className="form-control" id="exampleInputConfirmPassword" placeholder="Confirm Password" />
                    </div>
                    <div className="d-flex m-1">

                        <button type="button" className="btn btn-primary" onClick={(e) => submit(e)}>Submit</button>
                        <Link className="form-group m-1" to={'/login'} >Allready a User?</Link>
                    </div>

                </form>
            </div>
        </>
    )
}

export default Signup