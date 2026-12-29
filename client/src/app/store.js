import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/slices/auth.slice.js"
import roomReducer from '../features/Home/slices/room.slice.js'

export const store = configureStore({
    reducer : {
        auth : authReducer,
        room : roomReducer
    }
})