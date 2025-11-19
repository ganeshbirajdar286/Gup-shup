import React from 'react'
import { IoSearch } from "react-icons/io5";
import User from './User';
import {useDispatch, useSelector} from "react-redux"
import { logoutThunk } from '../../store/slice/user/user.thunk';
import { useNavigate } from 'react-router-dom';

function UserSlideBar() {
    const navigate=useNavigate()
    const dispatch =  useDispatch()
    const { otherUser}=useSelector((state)=>state.userReducer)

    
    const handelLogout=async()=>{
      let response =await  dispatch(logoutThunk())
      if(response?.payload){
        navigate("/login")
      }
    }
    return (
        <div className='max-w-[20rem] w-full  h-screen flex flex-col border-r border-r-white/10'>
            <h1 className='bg-gray-950 text-[#605DFF] h-[103px] flex justify-center items-center text-2xl'>Gup Shup</h1>
            <div className='p-3 '>
                <label className="input mt-3 rounded-2xl ">
                    <IoSearch />
                    <input type="search" className="grow" placeholder="Search" />
                </label>
            </div>
            <div className='h-full overflow-y-auto  '>
                {otherUser?.map((userdetail)=>{
                    return ( <User  key={userdetail?._id} userdetail={userdetail} />)
                })}
            </div>
            <div className='h-[5rem] bg-gray-950 flex  justify-between items-center p-3 '>
                <div className="avatar">
                    <div className="ring-primary ring-offset-base-100 w-12  rounded-full ring ring-offset-2">
                        <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
                    </div>
                </div>
                <button className="btn btn-primary" onClick={handelLogout}>Log Out</button>
            </div>
        </div>
    )
}

export default UserSlideBar
