import userModels from "../modles/useModels.js";

export const addDatas = async(req,res)=>{
    try {

        const {username,usermobile,userage,status} = req.body

        if(!username || !userage || !usermobile || !status){
            res.status(404).json({msg:"Please Fill the Form"})
            return
        }
        const adding = await userModels.create({username,usermobile,userage,status})
        res.status(201).json({msg:"Successfully Done"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:"Internal Error"})       
    }
}