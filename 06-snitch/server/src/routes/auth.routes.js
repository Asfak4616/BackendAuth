import express, { Router } from "express"
import {loginValidator, registerValidator} from "../validators/auth.validator.js"
import { register ,login,refresh,getMe} from "../controllers/auth.controller.js"
import { authenticate } from "../middleware/auth.middleware.js"
const router = express.Router()


/*
@post /api/auth/register
@param req Express req
@param req.body = {email,name,password}
@response res.status = 201 (if successful)
*/ 

router.post("/register",registerValidator,register)


/**
 * @post /api/auth/login
 * @param req
 * @param req.body = {email,password}
 * res.status(200)
 */

router.post("/login",loginValidator,login)

router.post("/refresh",refresh)

/**
 * @Get /api/auth/me
 * 
 */

router.get("/me",authenticate,getMe)

export default router;