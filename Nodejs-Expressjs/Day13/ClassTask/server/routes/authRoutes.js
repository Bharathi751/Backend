import express from 'express'
import { addingDatas, loginDatas, mydatas} from '../controllers/authController.js'
import { verifyToken } from '../middleware/authMiddleware.js'



// http://localhost:5000/api/auth/register
// http://localhost:5000/api/auth/login

// http://localhost:5000/api/auth/dashboard
const routes = express.Router()

routes.post('/register', addingDatas)
routes.post('/login', loginDatas)

routes.get('/dashboard',verifyToken, mydatas)


export default routes


// import express from 'express'


// const routes = expre