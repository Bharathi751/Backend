import authModel from "../models/authModels.js"
import bcrypt from 'bcrypt'

export const addingDatas = async(req,res)=>{
    try {
        const {username,useremail,userpassword} = req.body

        const hashPassword = await bcrypt.hash(userpassword,10)

        const adding = await authModel.create({username,useremail,userpassword:hashPassword})

        res.status(201).json({msg:"Successfully Created"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal Server Error"})
        
        
    }

}


export const loginDatas = async(req,res)=>{
    try {
        const {useremail,userpassword} = req.body

        const checkEmail = await authModel.findOne({useremail})

        if(!checkEmail){
            res.status(404).json({msg:"Email Not Found"})
            return
        }

        const checkPassword = await bcrypt.compare(userpassword,checkEmail.userpassword)

        if(!checkPassword){
            res.status(404).json({msg:"Password Not Match"})
            return
        }

        res.status(200).json({msg:"Success",checkEmail})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal Server Error"})
        
        
    }

}