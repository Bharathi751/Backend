import process from 'process'
import os from 'os'
import fs from 'fs'
import path from 'path'

const osDetails = async()=>{

    const folder = path.join(process.cwd(),"node","notes","os")

    const file = path.join(folder,"os-details.txt")

    fs.mkdirSync(folder,{recursive:true})

    const details = `OS:Details ${os.platform()},${os.arch()},${os.hostname()}`

    fs.writeFile(file,details,"utf-8",()=>{

        console.log('File Created');

        fs.readFile(file,'utf-8',(_,datas)=>{

            console.log(datas);
            

        })
    })

    return details

}  

export default osDetails