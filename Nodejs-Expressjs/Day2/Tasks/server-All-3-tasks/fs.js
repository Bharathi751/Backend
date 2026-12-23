import fs from 'fs'

// Task2

fs.writeFile("student.txt", "Name:Bharathi",()=>{
    console.log("File Created");
})

fs.readFile("student.txt","utf-8",(__,data)=>{
    console.log( "Inside Content:",data);
})

fs.appendFile("student.txt","\n Course:MERN",()=>{
    console.log("Data Updated Sucessfully");
})

fs.readFile("student.txt","utf-8",(_,datas)=>{
    console.log("Updated Content:",datas);
})

fs.unlink("student.txt",()=>{
    console.log("File Deleted Successfully");
})
