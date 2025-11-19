import conversationModel from "../models/conversationModel.js"
import messageModel from "../models/messageModel.js"
import { asyncHandler } from "../utils/asyncHandelarUtility.js";
import { errorHandler } from "../utils/errorHandelarUtility.js";


export const sendMessage = asyncHandler(async (req, res, next) => {
    const senderId = req.user.tokenData._id;
    const  receiverId = req.params.receiverID;
    const message = req.body.message;
   
    

    if (!senderId || ! receiverId || !message) {
        return next(new errorHandler("All filed are require", 400));
    }

    let conversation = await conversationModel.findOne({
        participants: { $all: [senderId,  receiverId] },
    });
    if (!conversation) {
        conversation = await conversationModel.create({ 
            participants: [senderId,  receiverId],
        })
    }


    const newMessage = await messageModel.create({
        senderId,
         receiverId,
        message,
    });

    if (newMessage) {
        conversation.messages.push(newMessage._id);
        await conversation.save();
    }
    res.status(200).json({
        success: true,
        responseData: {
           newMessage,
        }
    })

})
export const getMessages = asyncHandler(async (req, res, next) => {
    const myId = req.user.tokenData;
    const otherParticipantId = req.params.otherParticipantId;
  
    if (!myId || !otherParticipantId) {
      return next(new errorHandler("All fields are required", 400));
    }
  
    let conversation = await conversationModel.findOne({
      participants: { $all: [myId, otherParticipantId] },
    }).populate("messages");
  
    res.status(200).json({
      success: true,
      responseData: conversation,
    });
  });