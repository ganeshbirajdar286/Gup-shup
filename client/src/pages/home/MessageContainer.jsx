import React, { useEffect } from 'react'
import User from './User'
import Message from './Message'

import { useDispatch, useSelector } from "react-redux"
import { getMessageThunk, sendMessageThunk } from '../../store/slice/message/messageThunk'
import SendMessage from './SendMessage'

function MessageContainer() {
    const {messages} = useSelector((state)=>state.messageReducer);
    const dispatch = useDispatch();
    const { selectedUser } = useSelector((state) => state.userReducer);
   
    useEffect(() => {
        if (selectedUser?._id) dispatch(getMessageThunk({ otherParticipantId: selectedUser?._id }))
    }, [selectedUser])

    return (
    <>
    {!selectedUser?(
            <>please  the member</>
        ):(
            <div className='w-full h-screen flex  flex-col '>
            <div className='border-b border-b-white/10 p-1 '>
                <User  userdetail={selectedUser}/>
            </div>
            <div className='p-3 h-full overflow-y-auto'>
                {messages?.map((message,index)=>
                 <Message key={message?._id || index} messageDetail={message}/>
                )}
              
            </div>
        <SendMessage/>
        </div>
        )}
        

    </>

    )
}

export default MessageContainer
