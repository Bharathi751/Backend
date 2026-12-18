import express from 'express'
import { addStuData, getById, getByQuery, getStuData } from '../controllers/studentControllers.js'

// http://localhost:5000/api/students/add
// http://localhost:5000/api/students/getdatas
// http://localhost:5000/api/students/getbyid/546456567
// http://localhost:5000/api/students/getbyQuery


const sturoutes = express.Router()

sturoutes.post("/add",addStuData)
sturoutes.get("/getdatas",getStuData)
sturoutes.get("/getbyid/:userid",getById)
sturoutes.get("/getbyQuery",getByQuery)


export default sturoutes