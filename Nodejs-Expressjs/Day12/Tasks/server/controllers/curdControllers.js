import crudModel from "../models/crudModels.js"

export const taskAdd = async(req,res)=>{
    try {
        const {tasktitle,usertask,useradate,status} = req.body

        if(!tasktitle || !usertask || !taskdate || !status){
            res.status(404).json({msg:"Data Not Filled"})
            return
        }

        const checkTitle = await crudModel.findOne({tasktitle})

        if(checkTitle){
            res.status(404).json({msg:"Already this title is Used"})
            return
        }

        const add = await crudModel.create({tasktitle,usertask,useradate,status})

        res.status(201).json({msg:"Successfully Task Added"})
        
    } catch (error) {

        console.log('error',error);
        
        res.status(500).json({msg:error.message})
        
    }
}

export const taskGet = async(req,res)=>{
    try {
        const get = await crudModel.find()

        res.status(200).json({msg:"Sucess",get})
        
    } catch (error) {
        console.log("Error",error);
        
        res.status(500).json({msg:error.message})
        
    }
}


