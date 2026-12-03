import { Router } from "express";
import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";
import { generateTokens ,verifyAccessToken, verifyRefreshToken} from "../utils/auth.js";

const router = Router();

const refreshCookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email and password are required",
      });
    }

    const isUserExists = await userModel.findOne({ email });

    if (isUserExists) {
      return res.status(400).json({
        message: "User already exists",
        errors: [
          {
            path: "email",
            message: "User Already exists",
          },
        ],
      });
    }

    const user = await userModel.create({
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
    });

    const { accessToken, refreshToken } = generateTokens({ userId: user._id });

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("refreshToken", refreshToken, refreshCookieOptions);

    res.status(201).json({
      message: "User register Successfully",
      data: {
        user: {
          name: user.name,
          email: user.email,
        },
      },
      accessToken,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message || "Registration failed",
    });
  }
});


router.get("/me",async(req,res)=>{
  const accessToken = req.headers.authorization?.split(" ")[1]

  try{
const decoded = verifyAccessToken(accessToken)

const user = await userModel.findById(decoded.id)
res.status(200).json({
  message:"User Fetched Successfully",
  data :{
    user:{
      name:user.name,
      email:user.email
    }
  }
})
  }
  catch(error){
return res.status(401).json({
  message:"unauthorized , invalid or expired access token"
})
  }
})

router.post("/refresh",async(req,res)=>{

  const refreshToken = req.cookies.refreshToken

  if(!refreshToken){
    return res.status(401).json({
      message:"unauthorized, refresh token not found"
    })
  }

  try{
  const decoded = await verifyRefreshToken(refreshToken)

  const user = await userModel.findById(decoded.id)

  if(refreshToken !== user.refreshToken){
    user.refreshToken= null
    await user.save()

    return res.status(401).json({
      message:"Unauthorized, refresh token mismatch"
    })
  }
const {accessToken,refreshToken:newRefreshToken} = generateTokens({userId :user._id})

res.cookie("refreshToken", newRefreshToken, refreshCookieOptions)

user.refreshToken = newRefreshToken
await user.save()

res.status(200).json({
  message:"Tokens refreshed successfully",
  accessToken
})
  }
  catch(error){
 return res.status(401).json({
  message:"Unauthorized,Invalid or expired refresh token"
 })
  }
})

export default router;
                              
