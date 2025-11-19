import React, { useEffect, useState } from 'react'
import { FaUser } from "react-icons/fa";
import { FaKey } from "react-icons/fa";
import { Link,NavLink, useNavigate } from 'react-router-dom';
import{useDispatch,useSelector} from "react-redux"
import { loginUserThunk } from '../../store/slice/user/user.thunk';


const Login = () => {
    const navigate =useNavigate()
    const dispatch =useDispatch()
    const [loginData,setLoginData]=useState({
        username:"",
        password:"",
    });
    const handleInputChange=(e)=>{
        setLoginData({...loginData,[e.target.name]:e.target.value})
    }
    
    const handleLogin=async()=>{
       let response= await dispatch(loginUserThunk(loginData))
        if(response?.payload?.success){
            navigate("/")

        }    
    }
    const {isAuthenticated}=useSelector((state)=>state.userReducer)

    useEffect(()=>{
        if(isAuthenticated) navigate("/")
    },[isAuthenticated])
  

    return (
        <>
            <div className='relative'>
                <div className='w-[600px] bg-base-200 h-[350px] flex justify-center items-center absolute top-40 left-80'>
                    <div className='flex justify-center items-center  '>
                        <div  >
                            <label className="input input-bordered flex items-center gap-2 rounded-xl" >
                                <FaUser />
                                <input type="text"  name='username' placeholder="Username"  className='text-xl grow' onChange={handleInputChange} />
                            </label>
                            <label className="input input-bordered flex items-center gap-2 mt-4 rounded-xl">
                                <FaKey />
                                <input type="password" name='password' className='text-xl grow' placeholder='password'  onChange={handleInputChange}/>
                            </label>
                            <button className="btn btn-primary mt-6" onClick={handleLogin}>Login</button>
                        <p className='text-start mt-4 text-gray-500 text-lg'>don't have  Account?<Link to="/signup" className='text-blue-400 underline'>signup</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login
