import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'

export const addToCart = createAsyncThunk("cart/addToCart", async (data, thunkAPI) => {
    try{
        const response = await axios.post("http://localhost:4000/cart", data)
        return response.data
    }catch(error){
        return thunkAPI.rejectWithValue(error.response?.data || "Faild to add to cart")
    }
})

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: JSON.parse(localStorage.getItem("cart")) || [],
        loading: false,
        errorMessage: "",
        cartMessage: ""
    },
    reducers: {
        increment: (state, action) => {
             const item = state.items.find(i => i.id === action.payload);
             if (item) {
               item.quantity += 1;
               localStorage.setItem("cart", JSON.stringify(state.items));
             }
        },
        decrement: (state, action) => {
            const item = state.items.find(i => i.id === action.payload);
            if(!item) return
            if (item.quantity > 1) {
              item.quantity -= 1;
            } else {
              state.items = state.items.filter(i => i.id !== action.payload);
            }
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        remove: (state, action) => {
            state.items = state.items.filter(i => i.id !== action.payload)
            if (state.items.length === 0) {
              state.cartMessage = "Cart is empty"
            }
            localStorage.setItem("cart", JSON.stringify(state.items))
        }
    },
    
    extraReducers: (builder) => {
        builder.addCase(addToCart.pending, (state, action)=>{
            state.loading = true
            state.errorMessage = ""
        })
        
        builder.addCase(addToCart.fulfilled, (state, action)=>{
            state.loading = false
            state.cartMessage = "Cart is empty"
            const existingItem = state.items.find(
                item => item.id === action.payload.id
            );
    
            if (existingItem) {
              existingItem.quantity += action.payload.quantity || 1
            } else {
              state.items.push({
                ...action.payload, 
                quantity: action.payload.quantity || 1,
            });
            }
 
            localStorage.setItem("cart", JSON.stringify(state.items));
            })
    
            builder.addCase(addToCart.rejected, (state, action)=>{
                state.loading = false
                state.errorMessage = action.payload || "Faild to add to cart"
            })
        }
})

export const {increment, decrement, remove} = cartSlice.actions

export default cartSlice.reducer