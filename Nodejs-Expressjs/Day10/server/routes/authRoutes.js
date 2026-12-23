import express from 'express'
import { adding ,login} from '../controllers/authControllers.js'

const routes = express.Router()

routes.post("/register",adding)

routes.post("/login",login)

export default routes

// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login