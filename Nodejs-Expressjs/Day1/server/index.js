    

import http from 'http'

import sum, { looping, multiply } from './logics/sum.js'

const port = 6000

const app = http.createServer()

console.log(sum(10,30));

console.log(multiply(2,4));

console.log(looping(1,2,3,4,5,6,7,8,9,10));


app.listen(port,()=>{
    
    console.log(`Server Running  on http://localhost:${port}`)

})


