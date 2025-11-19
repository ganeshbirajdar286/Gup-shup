import { createAsyncThunk } from "@reduxjs/toolkit";
import {toast} from "react-hot-toast"
import { axiosInstance } from "../../component/utiles/axiosInstances";

export const loginUserThunk = createAsyncThunk(
    'users/login',
    async ({username,password},{rejectWithValue}) => {
     try {
      const response =await axiosInstance.post("/user/login",{
        username,password
      })
   
         toast.success('Successfully login!');
     return response.data
    } catch (error) {
      console.error(error)
      toast.error( "username or password is wrong")
      return rejectWithValue(error)

     }
      
    },
  )

  export const registerUserThunk = createAsyncThunk(
    'users/register',
    async ({username,password,fullName,confirmPassword,gender},{rejectWithValue}) => {
     try {
      const response =await axiosInstance.post("/user/register",{
        username,password,fullName,confirmPassword,gender
      })
      
         toast.success('Account create Successfully!');
     return response.data
    } catch (error) {
      console.error(error.message)
      toast.error( "user already exist " )
      return rejectWithValue(error)

     }
      
    },
  )

  export const logoutThunk = createAsyncThunk(
    'users/logout',
    async (_,{rejectWithValue}) => {
     try {
      const response =await axiosInstance.post("/user/logout")
         toast.success('logout Successfully!');
     return true
    } catch (error) {
      console.error(error.message)
      toast.error( error.response?.data?.message||"logout failed " )
      return rejectWithValue(error)

     }
      
    },
  )

  export const getUserProfileThunk = createAsyncThunk(
    'users/getProfile',
    async (_,{rejectWithValue}) => {
     try {
      const response =await axiosInstance.get("/user/get-profile")
      console.log(response)
     return response.data
    } catch (error) {

      // toast.error( "user already exist " )
       return rejectWithValue({
        message: error.response?.data?.message || error.message,
        status: error.response?.status,
      });
      

     }
      
    },
  )

  export const getOtherUserThunk = createAsyncThunk(
    'users/getOtherFile',
    async (_,{rejectWithValue}) => {
     try {
      const response =await axiosInstance.get("/user/getOtherUsers")
     return response.data
    } catch (error) {

      // toast.error( "user already exist " )
       return rejectWithValue({
        message: error.response?.data?.message || error.message,
        status: error.response?.status,
      });
      

     }
      
    },
  )

