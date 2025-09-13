import React, { useEffect, useState, useMemo } from 'react'
import Badge from '@mui/material/Badge';
import { Link, NavLink, useNavigate } from 'react-router-dom'
import Menu from '@mui/material/Menu';
import { DLT, logout } from './Actions/Action';
import { useDispatch, useSelector } from 'react-redux';
import { persistor } from './Store';;

function Navbar() {
    const navigate = useNavigate()
    const [isLogin, setIsLogin] = useState(localStorage.getItem("authToken") ? true : false)
    const [anchorEl, setAnchorEl] = useState(null)
    const open = Boolean(anchorEl);
    const dispatch = useDispatch()
    const [totalPrice, setTotalPrice] = useState(0)
    let getData = useSelector((state) => state.AddToCart)

    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);

    };

    const logouts = () => {
        dispatch(logout(getData))
        // persistor.purge();
        localStorage.removeItem("authToken")
        navigate('/');
    }

    const handleClose = () => {
        setAnchorEl(null);
    };

    const total = () => {
        let price = 0;
        getData.carts && getData.carts?.map((ele) => {
            price = ele.total + price
        })
        setTotalPrice(price)
    }

    const delet = (id) => {
        dispatch(DLT(id));
    }

    useEffect(() => {
        total()
    }, [total])

    useMemo(() => {
        setIsLogin(getData.authToken ? true : localStorage.getItem("authToken") ? true : false)
    }, [getData])

    return (
        <>
            <nav className="navbar navbar-expand-lg text-white bg-success">
                <div className="container-fluid">
                    <NavLink className="navbar-brand fs-1 fst-italic text-light" to="/">GoFood</NavLink>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link active text-light" aria-current="page" to="/">Home</Link>
                            </li>
                            {isLogin ? <li className="nav-item active ">
                                <Link className="nav-link active text-light" aria-current="page" to="/">MyOrder</Link>
                            </li> : ''}


                        </ul>

                    </div>
                    {!isLogin ?
                        <div className='d-flex'>
                            <Link className="btn bg-white mx-1 text-success  " to="/signup">Signup</Link>


                            <Link className="btn bg-white mx-1 text-success" to="/login">Login</Link>

                        </div>
                        : ''}

                    {isLogin ? <div className="d-flex">
                        <Badge badgeContent={getData.carts.length} color="primary"
                            id="basic-button"
                            aria-controls={open ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}
                        >
                            <button className="btn bg-white text-success">MyCart</button>
                        </Badge>

                        <button className="btn bg-white text-danger mx-3" onClick={() => logouts()}>Logout</button>
                    </div> : ""}
                </div>
            </nav>


            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                MenuListProps={{
                    'aria-labelledby': 'basic-button',
                }}
                className='bg-menu'
            >
                {
                    getData.carts.length ?
                        <div className='card_details' style={{ width: '24rem', padding: 10, background: "#212529" }}>
                            <i
                                onClick={() => handleClose()} className='fas fa-close smallclose' style={{ fontSize: 23, position: 'absolute', top: 2, right: 20, cursor: 'pointer', color: 'white' }}></i>
                            <table className='table table-borderless'>
                                <thead>
                                    <tr>
                                        <th scope="col">Photo</th>

                                        <th scope="col" style={{ marginLeft: 20 }}>Restorent Name</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        getData?.carts?.map((e) => {
                                            return <>
                                                <tr key={e.id}>
                                                    <td>
                                                        <NavLink to={`/cart/${e.id}`} onClick={() => handleClose()} >
                                                            <img src={e.img} alt='' style={{ width: '5rem', height: '5rem' }} />
                                                        </NavLink>
                                                    </td>
                                                    <td>
                                                        <p style={{ marginLeft: 20 }}>    {e.name}</p>
                                                        <p style={{ marginLeft: 20 }}> Size: {e.Size}</p>
                                                        <p style={{ marginLeft: 20 }}> price:₹ {e.total}/-</p>
                                                        <p style={{ marginLeft: 20 }}> Quantity: {e.quntity}</p>
                                                        <p style={{ color: 'red', fontSize: 20, cursor: 'pointer' }} ><i className='fas fa-trash smalltrash' onClick={() => delet(e.id)} ></i></p>
                                                    </td>
                                                    <td className='mt-5' >
                                                        <i style={{ color: 'red', fontSize: 20, cursor: 'pointer' }} className='fas fa-trash largetrash' onClick={() => delet(e.id)}  ></i>
                                                    </td>

                                                </tr>
                                            </>
                                        })


                                    }
                                    <td><p>Total : ₹ {totalPrice}</p></td>
                                </tbody>
                            </table>
                        </div>

                        :
                        <div className='card_details d-flex justify-content-center text-align-center'>
                            <i
                                onClick={() => handleClose()} className='fas fa-close smallclose' style={{ fontSize: 23, position: 'absolute', top: 2, right: 20, cursor: 'pointer', color: 'white' }}></i>
                            <p style={{ fontSize: 22 }}>Your card is Empty</p>
                            <img src='./cart.gif' alt='' className='emptycart' style={{ width: '5rem', padding: '10' }} />
                        </div>
                }



            </Menu>
        </>
    )
}

export default Navbar