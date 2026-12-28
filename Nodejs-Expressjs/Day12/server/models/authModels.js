import mongoose from "mongoose";

const authSchemas = new mongoose.Schema({
    username:String,
    useremail:String,
    userpassword:String
},{timestamps:true})

const authModel = mongoose.model("authdata",authSchemas)

export default authModel