import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import ConnectDB from './config/db.js'
import routes from './routes/authRoutes.js'

dotenv.config()

ConnectDB()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api/auth",routes)
 
const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`Server Running On http://localhost:${PORT}`);
})

// http://localhost:5000/api/auth