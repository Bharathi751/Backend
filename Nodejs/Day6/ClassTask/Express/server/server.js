import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import routes from './routes/useRoutes.js'

dotenv.config()

const server = express()

server.use(cors())

server.use(express.json())

server.use("/api/user",routes)

const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log(`Server is Running On http://localhost:${PORT}`);
})

