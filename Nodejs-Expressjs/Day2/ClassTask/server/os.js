import os from "os"

console.log(os.freemem());

const bytesPerGib = 1024 * 2 

const fmem = os.freemem()/bytesPerGib

console.log(fmem);
