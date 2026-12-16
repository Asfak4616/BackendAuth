import {body,validationResult} from "express-validator"

  export const registerValidation = [
   body("email")
   .exists().withMessage("email is required")
   .isEmail().withMessage("Invalid email address"),

   body("phone")
   .exists().withMessage("phone number is required")
   .isMobilePhone("en-IN").withMessage("Invalid phone number"),


   body("password")
   .exists().withMessage("Password is required")
   .trim().isLength({min:6}).withMessage("Password must be 6 character long"),
   (req,res,next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty){
        return res.status(400).json({
            massage:"Invalid request",
            errors:errors.array()
        })
    }
    next()
   }
]