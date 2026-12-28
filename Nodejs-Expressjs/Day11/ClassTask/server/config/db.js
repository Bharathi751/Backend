// import mongoose from "mongoose";

// const connectDB = async()=>{
//     try {
//         const conn = await mongoose.connect(process.env.MONGO_URI)
//         console.log(`DB Connected ${conn.connection.host}`);
//     } catch (error) {
//         console.log(error);
//         process.exit(1)
//     }
// }
// export default connectDB

import mongoose from "mongoose";

const connectDB = async ()=>{
    try {

        const con = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DB Connected ${con.connection.host}`);
    } catch (error) {
        console.log(error);
        process.exit(1)   
    }
}

export default connectDB