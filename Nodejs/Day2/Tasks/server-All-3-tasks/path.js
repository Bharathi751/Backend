import path from 'path'


// Task1

const filePath = path.join("documents","reports","students.csv")

console.log("FilePath:",filePath);

const folderName = path.dirname(filePath)

console.log("FolderName:",folderName);

const fileName = path.basename(filePath)

console.log("FileName:",fileName);

const extName = path.extname(filePath)

console.log("Extenstion:",extName);




