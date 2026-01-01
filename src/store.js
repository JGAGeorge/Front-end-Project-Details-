import { configureStore } from '@reduxjs/toolkit';
import loginSlice from './features/loginSlice'
import cartSlice from './features/cartSlice'

export const store = configureStore({
    reducer: {
        loginReducer: loginSlice,
        cartReducer: cartSlice
    }
})