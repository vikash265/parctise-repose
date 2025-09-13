
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Uses localStorage

// Initial State
let initial_State = {
    carts: [],  // This will now persist across page refreshes
    Signup: { status: false, data: '' },
    authToken: localStorage.getItem('authToken')
};

// Reducer Function
const AddToCart = (state = initial_State, action) => {
    console.log('Action Received:', action.type, action.payload);

    switch (action.type) {
        case 'ADD_Cart':
            return {
                ...state,
                carts: [...state.carts, action.payload] // Add item to cart
            };

        case "RMV_CART":
            return {
                ...state,
                carts: state.carts.filter((ele) => ele.id !== action.payload) // Remove item from cart
            };

        case 'fetchData':
            return { ...state, Signup: { status: action.payload.status, data: action.payload.data } };

        case 'fetchLogin':
            return {
                ...state,
                authToken: action.payload?.authToken || null,
                Signup: { status: action.payload?.status || false, data: action.payload?.data || [] }
            };

        case 'Logout_CART':
            return { ...state, authToken: null };

        default:
            return state;
    }
};

// Persist Configuration
const persistConfig = {
    key: 'cart', // Unique key for storing this reducer's state
    storage, // Uses localStorage to persist state
    whitelist: ['carts'] // Only persist 'carts' data
};

export default persistReducer(persistConfig, AddToCart); // Wrap the reducer
