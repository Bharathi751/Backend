

const arr = []
export const add = (req,res)=>{

    console.log(req)
    

   const {name,age} = req.body

   const obj = {name,age}

   arr.push(obj)

   res.status(201).json({msg:"Successfully"})

}

export const getdatas = (req,res)=>{

    res.status(200).json({arr})

}