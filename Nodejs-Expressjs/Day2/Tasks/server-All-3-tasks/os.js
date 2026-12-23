import { log } from 'console';
import os from 'os'

// Task3

console.log("PlatForm:",os.platform());

console.log("MachineName:",os.hostname());

console.log("Home Directory:",os.homedir());

const totalRam = os.totalmem()/(1024 ** 3)

console.log("TotalRam:",totalRam.toFixed(2),"GIB");

const freeRam = os.freemem()/(1024 ** 3)

console.log("FreeRam:",freeRam.toFixed(2),"GIB");




