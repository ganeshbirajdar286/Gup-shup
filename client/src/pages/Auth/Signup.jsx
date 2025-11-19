import React, { useState } from 'react'
import { FaUser } from "react-icons/fa";
import { FaKey } from "react-icons/fa";
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from "react-redux"
import { registerUserThunk } from '../../store/slice/user/user.thunk';
import toast from 'react-hot-toast';

const Signup = () => {
    const navigate =useNavigate();
    const dispatch = useDispatch();
    const [signUpData, setSignUpData] = useState({
        fullName: "",
        username: "",
        password: "",
        confirmPassword: "",
    });
    const handleInputChange = (e) => {
        setSignUpData({ ...signUpData, [e.target.name]: e.target.value });

    }
    console.log(signUpData)
    const handleSignup = async () => {
        if(signUpData.password !== signUpData.confirmPassword){
           return toast.error("enter correct password or username");
        }
        const response= await dispatch(registerUserThunk(signUpData))
        
        if(response?.payload?.success){
                navigate("/")
        }

        const {isAuthenticated}=useSelector((state)=>state.userReducer)

    useEffect(()=>{
        if(isAuthenticated) navigate("/")
    },[isAuthenticated]) 
    }
    return (
        <>
            <div className='relative'>
                <div className='w-[600px] bg-base-200 min-h-[500px] flex justify-center items-center absolute top-36 left-80'>
                    <div className='flex justify-center items-center  '>
                        <div  >
                            <label className="input input-bordered flex items-center gap-2 rounded-xl    ">
                                <FaUser />
                                <input type="text"  placeholder="Full Name" className='text-xl grow' name="fullName" onChange={handleInputChange} value={signUpData.fullName} />
                            </label>
                            <label className="input input-bordered flex items-center gap-2 rounded-xl  mt-4 ">
                                <FaUser />
                                <input type="text"  placeholder="Username" className='text-xl grow ' name="username" onChange={handleInputChange} value={signUpData.username} />
                            </label>
                            <label className="input input-bordered flex items-center gap-2 mt-4 rounded-xl">
                                <FaKey />
                                <input type="password"  className='text-xl grow' placeholder='password ' name="password" onChange={handleInputChange} value={signUpData.password} />
                            </label>
                            <label className="input input-bordered flex items-center gap-2 mt-4 rounded-xl">
                                <FaKey />
                                <input type="password"  className='text-xl grow' placeholder='Confirm password' name="confirmPassword" onChange={handleInputChange} value={signUpData.confirmPassword} />
                            </label>
                            <label className="flex items-center gap-2 mt-4 rounded-xl">
                                <label htmlFor='Male' className="input input-bordered flex items-center gap-2  rounded-xl">
                                    <input type="radio" name="gender" className="radio radio-primary " id='Male' value="Male" onChange={handleInputChange} />Male
                                </label>
                                <label htmlFor='Female' className="input input-bordered flex items-center gap-2  rounded-xl">
                                    <input type="radio" name="gender" className="radio radio-primary " id='Female' value="Female" onChange={handleInputChange}/>Female
                                </label>

                            </label>
                        

                            <button className="btn btn-primary mt-6" onClick={handleSignup}>Sign Up</button>
                            <p className='text-start mt-4 text-gray-500 text-lg'>Already have  Account?<Link to="/login" className='text-blue-400 underline'>Login</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Signup
