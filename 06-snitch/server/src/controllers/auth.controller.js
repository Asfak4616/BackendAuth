import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { createAccessToken, createRefreshToken } from "../utils/auth.utils.js";
/*
@description register an user save the data from req.body
@param req Express.Request
@param req.body object 
@param req.body.email String
@param req.body.name String
@param req.body.password String
*/
export async function register(req, res) {
  const { email, name, password } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    email,
  });
  if (isUserAlreadyExists) {
    return res.status(400).json({
      message: "User Already exists with this email address",
      errors: [
        {
          path: "email",
          msg: "User already exists with this email address",
        },
      ],
    });
  }
  const user = await userModel.create({
    email,
    name,
    passwordHash: await bcrypt.hash(password, 12),
  });
  const accessToken = createAccessToken({
    userId: user._id,
    role: user.role,
  });
  const refreshToken = createRefreshToken({
    userId: user._id,
    role: user.role,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

 await userModel.findByIdAndUpdate(user._id,{
    refreshToken
 })

  res.status(201).json({
    message: "User register successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        id: user._id,
      },
      accessToken
    },
  });
}


/**
 * @description  login a user and create new set of accessToken and refreshToken
 * @param req.body.email String
 * @param req.body.password String
 *
 */

export async function login(req,res){
   const {email,password} = req.body;
   const user = await userModel.findOne({
    email
   })


   if(!user){
    return res.status(400).json({
        message:"Invalid email or password"
    })
   }
   const isPasswordValid = await bcrypt.compare(password,user.passwordHash)
   if(!isPasswordValid){
    return res.status(400).json({
        message:"Invalid email or password"
    })
   }

    const accessToken = createAccessToken({
        userId:user._id,
        role:user.role
    })
    const refreshToken = createRefreshToken({
        userId:user._id,
        role:user.role
    })

    await userModel.findOneAndUpdate({
        email
    },{
        refreshToken
    })
    res.cookie("refreshToken",refreshToken,{
        httpOnly:true
    })
    res.status(200).json({
        message:"user loggedIn successfully",
        data:{
            user:{
                id: user._id,
                email:user.email,
                name:user.name
            },
            accessToken
        }
    })
    
}

/**
 * @post /api/auth/refresh
 * 
 */


export async function refresh(req,res) {
  const refreshToken = req.cookies.refreshToken

  if(!refreshToken){
    return res.status(401).json({
      message:"Refresh token is required"
    })
  }
}