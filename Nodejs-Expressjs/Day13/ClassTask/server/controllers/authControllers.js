import bcrypt from 'bcrypt'
import authModel from '../models/authModels.js'


export const addingDatas = async(req,res)=>{
    try {
        const {username,useremail,userpassword} = req.body

        const  hashPassword = await bcrypt.hash(userpassword,10)


        const add = await authModel.create({username,useremail,userpassword})
        
        res.status(201).json({msg:"Successsfully Done ",add})
    } catch (error) {
        console.log('Error',error);
        
        res.status(500).json({msg:"error"})
        
    }

}