import React, { useState, useEffect } from 'react'
import Cards from '../components/Cards'


// import Carousel from '../components/Carousel'


function Home() {
    const [FoodCategory, setFoodCategory] = useState([])
    const [FoodItemsData, setFoodItemsData] = useState([])
    const [Search, setSearch] = useState('')
    useEffect(() => {
        foodDatafunc()
    }, [])

    const foodDatafunc = async () => {
        const response = await fetch('http://localhost:5000/api/foodData', { method: 'GET', headers: { 'Content-Type': 'application/JSON' } });
        const responseData = await response.json();

        if (responseData.status) {
            setFoodItemsData([...responseData.data?.fooddata]);
            setFoodCategory([...responseData.data?.foodcategory])
            console.log(FoodItemsData, FoodCategory)
        }

    }

    return (
        <>
            <div>
                <div id="carouselExampleFade" className="carousel slide carousel-fade" >
                    <div className="carousel-caption d-none d-md-block" style={{ zIndex: '10' }}>
                        <form className="d-flex" role="search">
                            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={Search} onChange={((e) => setSearch(e.target.value))} />
                            {/* <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button> */}
                        </form>
                    </div>
                    <div className="carousel-inner" style={{ maxHeight: '380px', height: "100%" }}>
                        <div className="carousel-item active">
                            <img className="d-block  he" src="https://b.zmtcdn.com/data/pictures/9/18857339/8f53919f1175c08cf0f0371b73704f9b_o2_featured_v2.jpg" alt="First slide" />
                        </div>
                        <div className="carousel-item">
                            <img className="d-block  he" src="https://b.zmtcdn.com/data/pictures/chains/5/19295245/089cbcf1d3307542c72f77272556b28b_o2_featured_v2.jpg" alt="Second slide" />
                        </div>
                        <div className="carousel-item">
                            <img className="d-block  he" src="https://loremflickr.com/cache/resized/defaultImage.small_320_240_nofilter.jpg" alt="Third slide" />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
            <div className='container'>

                {FoodCategory?.map((items, index) => {
                    return <div className='row mb-3 ' key={items._id + index}>
                        <h2>{items.CategoryName}</h2>
                        <hr />

                        {FoodItemsData.filter((item) => {
                            return (item.CategoryName === items.CategoryName) && (item.name.toLowerCase().includes(Search.toLowerCase()))
                        })
                            .map((data, indexs) => (
                                <div className='col col-md-6 col-lg-3 ' key={data._id + indexs}><Cards data={data} options={data.options} /></div>
                            ))}
                    </div>
                })}
            </div>
        </>
    )
}

export default Home