
const arr =[]

export const addStuData =(req,res)=>{
    console.log(req.headers.authorization);

    const {name,mobile} = req.body
    
    if(!name || !mobile){
        res.status(404).json({msg:"Data in Invalid"})
        return
    }

    const obj = {id:Date.now(),name,mobile} 

    arr.push(obj)

    res.status(201).json({msg:"Successfully Added into Array"})

}


export const getStuData = (req,res)=>{

    if(arr.length==0){
        res.status(400).json({msg:"No Datas Found"})
        return
    }

    res.status(200).json({arr})

}


export const getById = (req,res)=>{
    console.log(req);

   const {userid} = req.params

   console.log(userid);

     const datasget = arr.find((e)=>e.id==userid)
     console.log(datasget);
     

    if(!datasget){
        res.status(404).json({msg:"No Datas Found"})
        return
    }
    res.status(200).json({datasget})
    
    
}


export const getByQuery =(req,res)=>{
    console.log(req.query);
    
}