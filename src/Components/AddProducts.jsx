import React, { useState } from "react";
import { toast } from "react-toastify";
// import Cumtom_dropdown from './Cumtom_dropdown'

export default function AddProducts() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    company: "",
    product_image: null,
  });
  const [Errors, setErrors] = useState({
    name: "",
    price: "",
    category: "",
    company: "",
    product_image: "",
  });
  const onChangeProduct = (e) => {
    if (e.target.name == "product_image") {
      console.log("files", e.target.files[0]);
      setProduct({ ...product, [e.target.name]: e.target.files[0] });
    } else {
      setProduct({ ...product, [e.target.name]: e.target.value });
    }
  };

  const validation = () => {
    let error = {};
    if (product.name == "") {
      error.name = "Name is required...";
    }
    if (product.category == "") {
      error.category = "Category is required...";
    }
    if (product.price == "") {
      error.price = "Price is required...";
    }
    if (product.company == "") {
      error.company = "Company is required...";
    }
    setErrors(error);
    return Object.keys(error).length > 0;
  };

  const handelSubmit = async () => {
    const validate = await validation();
    console.log(Errors);
    if (validate) {
      toast.error("Please Enter valid data...");
      return;
    }

    const userId = JSON.parse(localStorage.getItem("Token")).data._id;
    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("price", product.price);
    formData.append("category", product.category);
    formData.append("company", product.company);
    formData.append("product_image", product.product_image); // file

    try {
      const response = await fetch(
        `http://localhost:5000/api/add-product/${userId}`,
        {
          method: "post",
          body: formData,
        }
      );
      if (response.status == "ok") {
        toast.success("successfully Added...!");
      }
    } catch (error) {
      toast.error(error);
    }
  };
  return (
    <>
      <div className="main-add">
        <div className="form-div">
          <div>
            <h2>AddProducts</h2>
          </div>
          <div className="form-input">
            <input
              className={
                product["product_image"] ? "errors input-box" : "input-box"
              }
              type="file"
              name="product_image"
              placeholder="Enter product image..."
              onChange={(e) => onChangeProduct(e)}
              required
            />
            {product["product_image"] ? (
              <span>{Errors["product_image"]}</span>
            ) : (
              ""
            )}
          </div>
          <div className="form-input">
            <input
              className={!product["name"] ? "errors input-box" : "input-box"}
              type="text"
              name="name"
              placeholder="Enter product name..."
              value={product.name}
              onChange={(e) => onChangeProduct(e)}
              required
            />
            {!product["name"] ? (
              <span className="error">{Errors["name"]}</span>
            ) : (
              ""
            )}
          </div>
          <div className="form-input">
            <input
              className={
                product["price"] == "" ? "errors input-box" : "input-box"
              }
              type="text"
              name="price"
              placeholder="Enter product price..."
              value={product.price}
              onChange={(e) => onChangeProduct(e)}
            />
            {!product["price"] ? (
              <span className="error">{Errors["price"]}</span>
            ) : (
              ""
            )}
          </div>
          <div className="form-input">
            <input
              className={
                product["category"] == "" ? "errors input-box" : "input-box"
              }
              type="text"
              name="category"
              placeholder="Enter product Category..."
              value={product.category}
              onChange={(e) => onChangeProduct(e)}
            />
            {!product["category"] ? (
              <span className="error">{Errors["category"]}</span>
            ) : (
              ""
            )}
          </div>
          <div className="form-input">
            <input
              className={
                product["company"] == "" ? "errors input-box" : "input-box"
              }
              type="text"
              name="company"
              placeholder="Enter product company name..."
              value={product.company}
              onChange={(e) => onChangeProduct(e)}
            />
            {!product["company"] ? (
              <span className="error">{Errors["company"]}</span>
            ) : (
              ""
            )}
          </div>
          {/* <div>
                <Cumtom_dropdown/>
            </div> */}
          <div>
            <button
              className="Add-button"
              type="button"
              onClick={() => handelSubmit()}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
