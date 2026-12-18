import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'

dotenv.config()

const app = express()

app.use(cors());

app.use(express.json())

const PORT =process.env.PORT || 3000

app.get("/api/users", (req, res) => {
    console.log(req);
    res.send("Welcome to Express Server");
});

app.use("/api/students",userRoutes)

app.listen(PORT,()=>{
 console.log(`Server is Running On http://localhost:${PORT}`);
})

//http://localhost:5000/api/users
//http://localhost:5000/api/students