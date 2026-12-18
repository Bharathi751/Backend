import express from 'express'
import { add,getdatas } from '../controllers/userController.js'

const routes = express.Router()
//http://localhost:5000/api/students/adddata
//http://localhost:5000/api/students/getdata
routes.post("/adddata",add)

routes.get("/getdata",getdatas)

export default routes