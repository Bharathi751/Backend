import express from 'express'
import { taskAdd,taskGet } from '../controllers/curdControllers.js'

// http://localhost:5000/api/crud/add
// http://localhost:5000/api/crud/get


const routes = express.Router()

routes.post("/add",taskAdd)

routes.get("/get",taskGet)

export default routes