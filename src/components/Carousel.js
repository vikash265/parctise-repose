import React from 'react'

function Carousel() {
    return (
        <>
            <div id="carouselExampleFade" className="carousel slide carousel-fade" >
                <div className="carousel-caption d-none d-md-block" style={{ zIndex: '10' }}>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button>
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
        </>
    )
}

export default Carousel