import express from 'express'
import { addingDatas, loginDatas } from '../controllers/authControllers.js'

//  http://localhost:5000/api/auth/register
//  http://localhost:5000/api/auth/login


const routes = express.Router()

routes.post("/register",addingDatas)
routes.post("/login",loginDatas)

export default routes