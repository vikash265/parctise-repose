import React, { useRef, useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { AddToCart } from './Actions/Action';
import { useMemo } from 'react';
function Cards(props) {
    const dispatch = useDispatch();
    let authToken = useSelector((state) => state.AddToCart.authToken)
    const data = [1, 2, 3, 4, 5, 6]
    const priceoption = Object.keys(...props.options)
    const options = props.options[0]
    const [isReadMore, setIsReadMore] = useState(true);
    const [isLogin, setLogin] = useState(false);
    const [qunty, setQunty] = useState(1);
    const [size, setSize] = useState(priceoption[0])
    const priceRef = useRef()
    const quntRef = useRef()


    const toggleReadMore = () => {
        setIsReadMore(!isReadMore);
    };
    let finalPrice = qunty * parseInt(options[size])

    const Addcart = async () => {
        if (quntRef.current.value) {

        }

        dispatch(AddToCart({
            id: props.data._id, name: props.data.name, desc: props.data.description,
            img: props.data.img, quntity: qunty, total: finalPrice, Size: size
        }
        ));

        setQunty(1);

    }
    useMemo(() => {
        console.log(`cartsdata`, authToken);
        authToken = authToken ? true : localStorage.getItem("authToken") ? true : false
    }, [dispatch])
    useEffect(() => {
        setSize(priceRef.current.value)
        authToken = localStorage.getItem("authToken") ? true : false
    }, [])

    return (
        <>
            <div>
                <div class="card m-3" style={{ width: "16rem", transition: '.3s' }}>
                    <img id='cardimg' src={props.data.img} alt="..." />
                    <div class="card-body">
                        <h5 class="card-title">{props.data.name}</h5>
                        <p class="text">
                            {isReadMore ? props.data.description.slice(0, 50) : props.data.description}
                            <span
                                onClick={toggleReadMore}
                                className="read-or-hide"
                                style={{ color: "green" }}
                            >
                                {isReadMore ? "...read more" : " show less"}
                            </span>
                        </p>
                        <div className='container w-100'>
                            {isLogin ? 't' : "f"}--<select disabled={authToken ? null : true} className={` m-2 h-100 bg-success rounded ${authToken ? 'isEditable' : 'isNotEditable'}`} defaultValue={qunty} ref={quntRef} onChange={(e) => setQunty(e.target.value)}>
                                <option key={qunty} value={qunty == 1 ? 0 : qunty} selected>{qunty == 1 ? 0 : qunty}</option>
                                {data.map((e) => <option value={e} key={e}>{e}</option>)}
                            </select>
                            <select disabled={authToken ? null : true} className={' m-2 h-100 bg-success rounded ' + (authToken ? 'isEditable' : 'isNotEditable')} defaultValue={priceoption[0]} ref={priceRef} onChange={(e) => setSize(e.target.value)}>

                                {
                                    priceoption.map((data) => {
                                        return <option key={data} value={data}>{data}</option>
                                    })
                                }
                            </select>
                        </div>
                        <p>Total Price  ₹: {finalPrice}/-</p>
                        {authToken ? <div>
                            <button type='button' className='btn bg-success text-white' onClick={() => Addcart(props)}>AddToCart</button>
                        </div> : ""}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Cards