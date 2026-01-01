import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'

export const loginUser = createAsyncThunk("login", (data) => {
    return axios.get("http://localhost:5000/users").then((response)=>{
        const {username, password} = data
        const users = response.data
        let returnedUser = {}

        users.forEach((user) => {
            if(user.username === username && user.password === password) {
                returnedUser = user
            }
        });
        return returnedUser
    })
})

const loginSlice = createSlice({
    name: "loginSlice",
    initialState: {
        loading: false,
        user: JSON.parse(localStorage.getItem("user") || "{}") || {},
        errorMessage: ""
    },

    reducers: {
        logout: (state, action) => {
            state.user = {}
            localStorage.removeItem("user")
        }
    },

    extraReducers: (builder) => {
        builder.addCase(loginUser.pending, (state, action)=>{
            state.loading = true
            state.user = {}
            state.errorMessage = ""
        })

        builder.addCase(loginUser.fulfilled, (state, action)=>{
            state.loading = false
            if(Object.keys(action.payload).length === 0){
                state.user = {}
                state.errorMessage = "Username or pasword wrong"
            }else{
                state.user = action.payload
                localStorage.setItem("user", JSON.stringify(action.payload))
                state.errorMessage = ""
            }
        })

        builder.addCase(loginUser.rejected, (state, action)=>{
            state.loading = false
            state.user = {}
            state.errorMessage = action.payload.message
        })
    }
})

export default loginSlice.reducer

export const {logout} = loginSlice.actions