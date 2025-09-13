// import { legacy_createStore as createStore, compose, applyMiddleware } from 'redux'
import { mainReducer } from './reducers/main'
import { thunk } from 'redux-thunk'
import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Uses localStorage
// import rootReducer from './reducers'; // Your combined reducers
// const composeEnhancers = (typeof window !== 'undefined' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;

// const store = createStore(mainReducer, composeEnhancers(applyMiddleware(thunk)))
// export default store;



// Create Redux store with persisted reducer
export const store = configureStore({
    reducer: mainReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false, // Required for redux-persist
        }).concat(thunk),
});

export const persistor = persistStore(store);

