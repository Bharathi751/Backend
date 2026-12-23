import path from 'path'

import fs from 'fs'

import process from "process"

import dotenv from "dotenv"

// Path

// const filePath = path.join("notes","node","demo.txt")

// console.log(filePath);

// const fileName = path.basename(filePath)

// console.log(fileName);

// const folderName = path.dirname(filePath)

// console.log(folderName);

// const exteName = path.extname(filePath)

// console.log(exteName);

// const fullPath = path.resolve(filePath)

// console.log(fullPath);

// const relativePath = path.relative(filePath)

// console.log(relativePath);


// File

// const filePath = path.resolve("demo.txt")

// const filePath = path.join("node","notes")


// /* fs.writeFile(filePath,"Name: Bharathi\n",{flag:"wx"},()=>{
//     console.log("File Created");
    
// })

// fs.readFile(filePath,"utf-8",(error,datas)=>{
//     console.log(datas);
// })

// fs.appendFile(filePath,"Course:MERN\n",()=>{
//     console.log("File Updated");
// })

// fs.unlink(filePath,()=>{
//     console.log("File Deleted");  
// }) */

// fs.mkdir(filePath,{recursive:true},()=>{
//     console.log("Folder Created");
// })

// fs.writeFile("demo.txt","Node is the server",{flag:"wx"},()=>{
//     console.log("File Created");
    
// Process

dotenv.config()

const filePath = path.join("node","notes")

// const name = process.argv[1] || "Bala"

// console.log(name);

// console.log(process);

// const port = process.env.PORT || 5000

// console.log(port);

const working = process.cwd()

// console.log(working );

const arck = process.platform

console.log(arck);


