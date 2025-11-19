import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-hot-toast"
import { axiosInstance } from "../../component/utiles/axiosInstances";

export const sendMessageThunk = createAsyncThunk(
    'message/sendMessage',
    async ({ receiverID, message }, { rejectWithValue }) => {
        try {
            console.log(receiverID,message)
            const response = await axiosInstance.post(`/message/send/${receiverID}`, {
             message
            })
            console.log(response)
            return response.data
        } catch (error) {
            console.error(error)
            return rejectWithValue(error)
        }
    },
)

export const getMessageThunk = createAsyncThunk(
    'message/getMessage',
    async ({ otherParticipantId }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/message/getmessage/${otherParticipantId}`, {
                otherParticipantId
            })
            console.log(response)
            return response.data
        } catch (error) {
            console.error(error)
            return rejectWithValue(error)
        }
    },
)
