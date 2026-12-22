import express from 'express'
import { addDatas,getdatas,getByIdDatas,updateDatas,deleteDatas } from '../controllers/crudControllers.js'

// http://localhost:5000/api/crud/register
// http://localhost:5000/api/crud/getdata
// http://localhost:5000/api/crud/getdataone
// http://localhost:5000/api/crud/updatedata
// http://localhost:5000/api/crud/deletedata


const routes = express.Router()

routes.post("/register",addDatas)

routes.get("/getdata",getdatas)

routes.get("/getdataone/:userid",getByIdDatas)

routes.put("/updatedata/:userid",updateDatas)

routes.delete("/deletedata/:userid",deleteDatas)


export default routes