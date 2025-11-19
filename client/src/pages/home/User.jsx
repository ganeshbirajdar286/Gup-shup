import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setSelectedUser } from '../../store/slice/user/user.slice'

const User = ({userdetail}) => {
    const dispatch = useDispatch()
    const {selectedUser} =useSelector((state)=>state.userReducer)

    const handelClick=()=>{
        dispatch(setSelectedUser(userdetail))
      }
    return (
        <div onClick={handelClick} className={`flex  items-center gap-5 ml-2 hover:bg-slate-500 rounded-xl cursor-pointer ${userdetail?._id === selectedUser?._id && "bg-slate-500"}  `}>
            <div className="avatar avatar-online mt-2">
                <div className="w-14 rounded-full ">
                    <img src={userdetail?.avatar} />
                </div>
            </div>
           <div>
           <h2 className='line-clamp-1' >{userdetail?.fullName}</h2>
           <p className='text-sm'>{userdetail?.username}</p>
           </div>
        </div>
    )
}

export default User
