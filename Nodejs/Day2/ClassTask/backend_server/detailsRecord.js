import path from 'path'
import fs from 'fs'
import os from 'os'


const filePath = path.join("node","notes")

const obj = {sysos:os.platform,arc:os.arch,host:os.hostname}

 fs.mkdir(filePath,{recursive:true},()=>{
    console.log('Folder created');
 })

 const change = JSON.stringify(obj)

fs.writeFile(`${filePath}/detail.txt`,change,{flag:"wx"},()=>{
  console.log("File Created");
})

fs.readFile(`${filePath}/detail.txt`,"utf-8",(_,datas)=>{
    console.log(datas);
    
})