import http from 'http'
import greet from './tasks/greet.js';
import math from './tasks/math.js';
import { number } from './tasks/number.js';
import { multiply, subtract } from './tasks/calculator.js';


const port = 3000

const app = http.createServer()

console.log(greet("Bharathi"));

console.log(math(10,5));

console.log(number(7));

console.log(subtract(8,3))

console.log(multiply(8,3));




app.listen(port,()=>{
    console.log(`http://localhost${port}`);
    
})