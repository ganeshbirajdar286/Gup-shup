import React from 'react'
import { useSelector } from 'react-redux'

function Message({messageDetail}) {

  const {userProfile} =useSelector((state)=>state.userReducer)
  console.log(userProfile._id,messageDetail?.senderId)
   
   

  return (
    <div>
      <div className= {`chat  ${userProfile._id ===messageDetail?.senderId?"chat-end":"chat-start"}`}>
        <div className="chat-image avatar">
          <div className="w-10 rounded-full">
            <img
              alt="Tailwind CSS chat bubble component"
              src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
          </div>
        </div>
        <div className="chat-header">
          Obi-Wan Kenobi
          <time className="text-xs opacity-50">12:45</time>
        </div>
        <div className="chat-bubble">{messageDetail?.message}</div>
      </div>
      
    </div>
  )
}

export default Message
