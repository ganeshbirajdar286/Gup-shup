
import userModel from "../models/userModel.js"
import { asyncHandler } from "../utils/asyncHandelarUtility.js";
import { errorHandler } from "../utils/errorHandelarUtility.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"

export const register = asyncHandler(async (req, res, next) => {
    const { fullName, username, password, gender } = req.body;
    console.log(fullName, username, password, gender);
    if (!fullName || !username || !password || !gender) {
        return next(new errorHandler("All filed are  required", 400));
    }

    const user = await userModel.findOne({ username })
    if (user) {
        return next(new errorHandler("user already exist", 400))
    };
    const avatarType = gender === "male" ? "boy" : "girl";
    const avatar = `https://avatar.iran.liara.run/public/${avatarType}?username=${username}`;

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const newUser = await userModel.create({
        fullName,
        username,
        password: hash,
        gender,
        avatar,
    })

    const tokenData = {
        _id: newUser._id,
    }
    const token = jwt.sign({ tokenData }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE })

    res.status(200).cookie("token", token, {
        expires: new Date(
            Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,
    }).json({
        success: true,
        responseData: {
            newUser,
            token,
        }
    })



})

export const login = asyncHandler(async (req, res, next) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return next(new errorHandler("please enter vaild username or password", 400));
    }
    console.log(username, password);
    const user = await userModel.findOne({ username })
    if (!user) {
        return next(new errorHandler("please enter valid username or password", 400))
    };
    const tokenData = {
        _id: user._id,
    }
    const token = jwt.sign({ tokenData }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE })

    const hashPassword = await bcrypt.compare(password, user.password);
    if (!hashPassword) {
        return next(new errorHandler("please  enter valid username or password"));
    }
    res.status(200)
        .cookie("token", token, {
            expires: new Date(
                Date.now() + process.env.COOKIE_EXPIRES * 24 * 60 * 60 * 1000
            ),
            httpOnly: true,
        }).json({
            success: true,
            responseData: {
                user
            }
        })




})

export const getProfile = asyncHandler(async (req, res, next) => {
    const userID = req.user.tokenData;
    console.log(userID)
    const profile = await userModel.findById(userID);
    res.status(200).json({
        success: true,
        responseData: profile,
    })

})

export const logout = asyncHandler(async (req, res, next) => {
    res.status(200)
        .cookie("token", "", {
            expires: new Date(
                Date.now()
            ),
            httpOnly: true,
        })
        .json({
            success: true,
            message:"you successfully logout",
        })

})

export const getOtherUsers = asyncHandler(async (req, res, next) => {

    const OtherUsers= await userModel.find({
        _id:{$ne: req.user.tokenData}
    })
    res.status(200)
        .json({
            success: true,
           responsesData:OtherUsers,
        })

})
