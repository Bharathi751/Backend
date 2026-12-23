import mongoose from 'mongoose'

const ConnectDB = async()=>{
    try {
        const dbcon = await mongoose.connect(process.env.MONGO_URI)
        console.log(`DB Connected Successfully ${dbcon.connection.host}`);
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

export default ConnectDB