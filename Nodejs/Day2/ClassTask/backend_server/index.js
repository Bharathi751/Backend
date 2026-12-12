import http from 'http'
import dotenv from 'dotenv'


dotenv.config()

const app = http.createServer()

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server Running on http://localhost:${PORT}`);
    
})