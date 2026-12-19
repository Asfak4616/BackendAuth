import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs"
import { createAccessToken,createRefreshToken } from "../utils/auth.utils.js";


/*
@description register an user save the data from req.body
@param req Express.Request
@param req.body object 
@param req.body.email String
@param req.body.name String
@param req.body.password String
*/ 

export async function register(req,res) {
    

    const{email,name,password} = req.body

    const isUserAlreadyExists = await userModel.findOne({
        email
    })
    if(isUserAlreadyExists){
        return res.status(400).json({
            message:"User Already exists with this email address",
            errors:[
                {
                    path:"email",
                    msg:"User already exists with this email address"
                }
            ]
        })
    }
    const user = await userModel.create({
        email,
        name,
        passwordHash:await bcrypt.hash(password,12)
    })
    const accessToken = createAccessToken({
        userId:user._id,
        role:user.role
    })
    const refreshToken =createRefreshToken({
        userId:user._id,
        role:user.role
    })

    res.cookie("refreshToken",refreshToken,{
        httpOnly:true
    })

    res.status(201).json({
        message:"User register successfully",
        data:{
            user:{
                email:user.email,
                name:user.name,
                id:user._id
            }
        }
    })
}
