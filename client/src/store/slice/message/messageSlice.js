import { createSlice } from '@reduxjs/toolkit'
import { getMessageThunk, sendMessageThunk } from './messageThunk';

 const initialState= {
    ButtonLoading:false,
    messages:null,
    screenLoading:true,
}


export const messageSlice= createSlice({
    name: "message",
   initialState,
    reducers: {
    },
    extraReducers: (builder) => {
        // send message
        builder.addCase(sendMessageThunk.fulfilled, (state, action) => {
            console.log("fulfilled");
            console.log(state.message)
            state.messages=[...state.messages,action.payload?.responseData];
                state.ButtonLoading=false;
        })
        builder.addCase(sendMessageThunk.pending, (state, action) => {
            console.log("pending");    
            state.ButtonLoading=true;
        })
        builder.addCase(sendMessageThunk.rejected, (state, action) => {
            console.log("rejected"); 
            state.ButtonLoading=false;
        })
          
         // get message
         builder.addCase(getMessageThunk.fulfilled, (state, action) => {
            console.log("fulfilled");
              console.log(action.payload)
              state.messages=action.payload?.responseData?.messages;
                state.ButtonLoading=false;
                state.screenLoading=false;
        })
        builder.addCase(getMessageThunk.pending, (state, action) => {
            console.log("pending");    
            state.ButtonLoading=true;
           
        })
        builder.addCase(getMessageThunk.rejected, (state, action) => {
            console.log("rejected"); 
            state.ButtonLoading=false;
            state.screenLoading=false;
        })
    },

})

export const {} = messageSlice.actions

export default messageSlice.reducer