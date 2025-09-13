import persistReducer from "./Reducer";

import { combineReducers } from "redux"

export const mainReducer = combineReducers({ AddToCart: persistReducer });