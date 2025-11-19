import { createSlice } from '@reduxjs/toolkit'
import { getOtherUserThunk, getUserProfileThunk, loginUserThunk, logoutThunk, registerUserThunk } from './user.thunk';
import axios from 'axios';

 const initialState= {
    isAuthenticated: false,
    screenLoading:true,
    userProfile:null,
    ButtonLoading:false,
    otherUser:null,
    selectedUser:null,
}


export const userSlice = createSlice({
    name: "user",
   initialState,
    reducers: {
     setSelectedUser:(state,action)=>{
       state.selectedUser=action.payload;
     }
    },
    extraReducers: (builder) => {
        // login user
        builder.addCase(loginUserThunk.fulfilled, (state, action) => {
            console.log("fulfilled");
                state.userProfile=action.payload?.responseData?.user;
                state.ButtonLoading=false;
                state.isAuthenticated=true;
        })
        builder.addCase(loginUserThunk.pending, (state, action) => {
            console.log("pending");    
            state.ButtonLoading=true;
        })
        builder.addCase(loginUserThunk.rejected, (state, action) => {
            console.log("rejected"); 
            state.ButtonLoading=false;
        })

         // register user
         builder.addCase(registerUserThunk.fulfilled, (state, action) => {
            console.log("fulfilled");
                state.userProfile=action.payload?.responseData?.user;
                state.ButtonLoading=false;
                state.isAuthenticated=true;
        })
        builder.addCase(registerUserThunk.pending, (state, action) => {
            console.log("pending");    
            state.ButtonLoading=true;
        })
        builder.addCase(registerUserThunk.rejected, (state, action) => {
            console.log("rejected"); 
            state.ButtonLoading=false;
        })

            // logout user
            builder.addCase(logoutThunk.fulfilled, (state, action) => {
                console.log("fulfilled");
                    state.userProfile=null;
                    state.ButtonLoading=false;
                    state.isAuthenticated=false;
            })
            builder.addCase(logoutThunk.pending, (state, action) => {
                console.log("pending");    
                state.ButtonLoading=true;
            })
            builder.addCase(logoutThunk.rejected, (state, action) => {
                console.log("rejected"); 
                state.ButtonLoading=false;
            })


            
            // getProfile user
            builder.addCase(getUserProfileThunk.fulfilled, (state, action) => {
                console.log("fulfilled");
                    state.userProfile=action.payload?.responseData;
                    state.isAuthenticated=true;
                    state.screenLoading=false;
            })
            builder.addCase(getUserProfileThunk.pending, (state, action) => {
                console.log("pending");    
            })
            builder.addCase(getUserProfileThunk.rejected, (state, action) => {
                console.log("rejected"); 
                state.screenLoading=false
            })

             
            // getOtheruser
            builder.addCase(getOtherUserThunk.fulfilled, (state, action) => {
                console.log("fulfilled");
                    state.screenLoading=false;
                    state.otherUser=action.payload?.responsesData;
            })
            builder.addCase(getOtherUserThunk.pending, (state, action) => {
                console.log("pending");    
            })
            builder.addCase(getOtherUserThunk.rejected, (state, action) => {
                console.log("rejected"); 
                state.screenLoading=false
            })
    },

})

export const {setSelectedUser} = userSlice.actions

export default userSlice.reducer