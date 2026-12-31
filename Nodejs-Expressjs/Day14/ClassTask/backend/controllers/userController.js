import User from "../models/userModel.js"
import bcrypt from "bcrypt"
import generateToken,{cookieOptions} from "../utils/generateToken.js"

export const register = async (req,res)=>{
    try {
        
        const {name, email, password} = req.body

        if(
            !name ||
            !email ||
            !password ||
            !name.trim() ||
            !email.trim() ||
            password.length < 8
        ){
            return res.status(400).json({
                msg:"Enter the valid details and an 8 character password"
            })
        }

        const normalizedEmail = email.trim().toLowerCase()

        const existingUser = await User.findOne({
            email:normalizedEmail
        })

        if(existingUser){
            return res.status(409).json({
                msg:"User already exists"
            })
        }
        
        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name:name.trim(),
            email: normalizedEmail,
            password:hashedPassword
        })

        res.status(201).json({
            msg:"Registration Successfull",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })

    } catch (error) {
        if(error.code === 11000){
            return res.status(409).json({
                msg:"User already exits"
            })
        }

        res.status(500).json({
            msg:"Registration failed"
        })
        
    }
}


export const login = async(req,res)=>{
    try {

        const {email, password} = req.body

        if(
            !email ||
            !password ||
            !email.trim()
        ){
            return res.status(400).json({
                msg:"Email and Password are Required"
            })
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })

        if(!user){
            res.status(401).json({
                msg:"Invalid email or password"
            })
        }

        const match = await bcrypt.compare(password,user.password)

        if(!match){
            return res.status(401).json({
                msg:"invalid eamil or password"
            })
        }

        generateToken(res, user._id)

        res.status(200).json({
            msg:"Login Successfull",
            user:{
                id:user._id,
                name:user.name,
                email:user.email
            }
        })
        
    } catch (error) {
        res.status(500).json({
            msg:"Login Failed"
        })
        
    }

}

export const dashboard = (req, res) => {

  res.status(200).json({
    message: "Welcome to Dashboard",

    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      createdAt: req.user.createdAt,
      updatedAt: req.user.updatedAt
    }
  });
};


export const logout = (req, res) => {

  res.clearCookie("token", cookieOptions());

  res.status(200).json({
    message: "Logout successful"
  });
};