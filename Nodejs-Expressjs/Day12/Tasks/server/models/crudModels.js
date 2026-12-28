import mongoose from 'mongoose'

const crudSchema = new mongoose.Schema({
    tasktitle:String,
    usertask:String,
    useradate:Date,
    status:{type:String,default:"Pending"}
},{timestamps:true})

const  crudModel = mongoose.model("dbcrud",crudSchema)

export default crudModel

