import bcrypt from 'bcrypt'
import authModel from '../models/authModels.js';

export const adding = async(req,res)=>{
    try {
        const {username,useremail,userpassword} = req.body

        const hashedPassword = await bcrypt.hash(userpassword,10)

        console.log(hashedPassword);

        const add = await authModel.create({username,useremail,userpassword:hashedPassword})

        res.status(201).json({msg:"Successfully done"})
        
    } catch (error) {
        console.log('Running',error);
        
        
    }
}


export const login = async(req,res)=>{
    try {
        const {useremail, userpassword} = req.body

        const checkEmail = await authModel.findOne({useremail})

        if(!checkEmail){
            res.status(404).json({msg:"Email ID Not Found"})
        }

       const checkPassword = await bcrypt.compare(userpassword,checkEmail.userpassword)

       if(!checkPassword){
        res.status(404).json({msg:"Password Not Match"})
       }

       res.status(200).json({msg:"Success"})


    } catch (error) {
        console.log('Running',error);
        
    }
}