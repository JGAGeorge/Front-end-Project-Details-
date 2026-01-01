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
        items: [],
        loading: false,
        errorMessage: "",
    },
    reducers: {
        increment: (state, action) => {
            state.count += 1
        },
        decrement: (state, action) => {
            state.count -= 1
        },
        reset: (state, action) => {
            state.count = 0
        }
    },

        extraReducers: (builder) => {
            builder.addCase(addToCart.pending, (state, action)=>{
                state.loading = true
                state.errorMessage = ""
            })
    
            builder.addCase(addToCart.fulfilled, (state, action)=>{
                state.loading = false
            const existingItem = state.items.find(
              (item) => item.id === action.payload.id
            );
    
            if (existingItem) {
              existingItem.quantity += 1;
            } else {
              state.items.push(action.payload);
            }
 
            localStorage.setItem("cart", JSON.stringify(state.items));
            })
    
            builder.addCase(addToCart.rejected, (state, action)=>{
                state.loading = false
                state.errorMessage = action.payload.message
            })
        }
})

export const {increment, decrement, reset} = cartSlice.actions

export default cartSlice.reducer