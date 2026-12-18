import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'

dotenv.config()

const app = express()

app.use(cors())

app.use(express.json())

const PORT = process.env.PORT || 2000

app.use("/api/students",userRoutes)

app.listen(PORT,()=>{
    console.log(`Server is Running ON http://localhost:${PORT}`);
})

// http://localhost:4000/api/students