import React, { useState } from 'react'
import { MdSend } from "react-icons/md"
import { useDispatch, useSelector } from 'react-redux';
import { sendMessageThunk } from '../../store/slice/message/messageThunk';
const SendMessage = () => {
  const [message,setMessage]=useState("");
  const dispatch=useDispatch();
  const {selectedUser}=useSelector((state)=>state.userReducer);
  const handleSendMessage=()=>{
     dispatch(sendMessageThunk({receiverID:selectedUser?._id,message:message}))
      
  }
  return (
    <>
 <div className='flex ' >
                <input onChange={(e)=>{setMessage(e.target.value)}} type="text" placeholder="Typehere..." className="input input-primary w-full  p-6 "/>
                <button onClick={handleSendMessage} className="btn text-2xl">
                <MdSend />
                    Send
                </button>
            </div>
    </>
  )
}

export default SendMessage
