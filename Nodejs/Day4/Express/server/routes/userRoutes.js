import express from 'express'
import {adddetails, getdetails} from '../controllers/userController.js'

const routes = express.Router()

routes.post("/adddata",adddetails)

routes.get("/getdata",getdetails)

export default routes

// http://localhost:4000/api/students/adddata
// http://localhost:4000/api/students/getdata