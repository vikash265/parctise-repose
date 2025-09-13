export const AddToCart = (data) => {
    return {
        type: "ADD_Cart",
        payload: data
    }
}
export const DLT = (id) => {
    return {
        type: "RMV_CART",
        payload: id
    }
}
export const logout = (id) => {
    return {
        type: "Logout_CART",
        payload: id
    }
}

export const fetchData = (data) => async (dispatch) => {
    try {
        const response = await fetch(data.url, data.method);
        const datanew = await response.json()
        if (datanew.status === true) {
            alert("Signup Successfully!")
        }
        else {
            alert("Invalid Credentials ")
        }
        await dispatch({ type: "fetchData", payload: datanew.status })
    } catch (error) {
        console.log(error)

    }
}

export const fetchLogin = (data) => async (dispatch) => {
    dispatch({ type: 'fetchLogin' });
    try {
        const response = await fetch(data.url, data.method);
        const datanew = await response.json()
        if (datanew.status !== true) {
            alert("Invalid Credentials ")
        }
        console.log('authToken', datanew.authToken)
        localStorage.setItem('authToken', datanew.authToken)

        await dispatch({ type: "fetchLogin", payload: { status: datanew.status, data: "Login Successfully!", authToken: datanew.authToken } })
    } catch (error) {
        console.log(error)

    }
}

