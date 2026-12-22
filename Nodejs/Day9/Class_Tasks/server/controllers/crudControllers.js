import crudModels from "../models/crudModels.js"

export const addDatas = async (req,res)=>{

    try {

        const {username,userage,usermobile,useremail} = req.body

        if(!username || !userage || !usermobile || !useremail){
            res.status(404).json({msg:"Data Needed"})
            return
        }

        const checkEmail = await crudModels.findOne({useremail})
         /* console.log(checkEmail); */

         if(checkEmail){
            res.status(404).json({msg:"Already in Use"})
            return
         }
        
        const add = await crudModels.create({username,userage,usermobile,useremail})
        res.status(201).json({msg:"Sucessfully Created"}) 

    } catch (error) {
        console.log("error",error)
        res.status(500).json({msg:error.message}) 
        
    }

}

export const getdatas = async(req,res)=>{
    try {
        const get = await crudModels.find()
        res.status(200).json({mydatas:get})
        
    } catch (error) {
        console.log("error",error)
        res.status(500).json({msg:error.message})
        
    }
}

export const getByIdDatas = async (req,res)=>{
    
    try {
        const {userid} = req.params

        const getone = await crudModels.findById(userid)
        res.status(200).json({data:getone}) 
        
    } catch (error) {
        console.log("error",error)
        res.status(500).json({msg:error.message})
        
    }

}

export const updateDatas = async (req,res)=>{
    try {
        const {userid} = req.params

        const {username,userage,usermobile,useremail} = req.body ?? {}

        if(!username || !userage || !usermobile || !useremail){
            res.status(404).json({msg:"Data Needed"})
            return
        }

        const updatedata = await crudModels.findByIdAndUpdate(userid,{username,userage,usermobile,useremail},{returnDocument:"after",runValidators:true})
        res.status(200).json({msg:"Successfully Updated"})


        
    } catch (error) {
        console.log("error",error)
        res.status(500).json({msg:error.message})
        
    }

}

export const deleteDatas = async(req,res)=>{
    try {
        const {userid} = req.params

           const deletes = await crudModels.findByIdAndDelete(userid)
           res.status(200).json({msg:"Seuccesssfully deleted"})

        
        
    } catch (error) {
        console.log("error",error)
        res.status(500).json({msg:error.message})
        
    }

}