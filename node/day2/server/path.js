import path from 'path'
import fs from 'fs'
import { log } from 'console'


import dotenv from 'dotenv'

// //<--this one is join the path name -->//
// const filepath=path.join( "notes","node","demo.txt")
// console.log(filepath)

//  //<--this one is find card file name example demo.txt is the file-->//
// const filename=path.basename(filepath)
// console.log(filename)

// const foldername=path.dirname(filepath)
// console.log(foldername)

// const extensionname=path.extname(filepath)
// console.log(extensionname)

// const fullpath=path.resolve(filepath)
// console.log(fullpath)

// const relative=path.relative(filename)
// console.log(relative)

// const filepath=path.resolve( "demo.txt")

// fs.writeFile(filepath,"Name:praveen\n",{flag:"wx"},()=>{
//     console.log("file created")
// })

// fs.readFile(filepath,"utf-8",(error,datas)=>{

//     console.log(datas)
// })
// fs.appendFile(filepath,"course:MERN\n",()=>{

//     console.log("updated the file")
// })

// fs.unlink(filepath,()=>{
//     console.log("file deleted")
// })


// const filepath=path.join("notes","node")
// fs.mkdir(filepath,{recursive:true},()=>{

//     console.log("file created");
    
// })

// fs.writeFile(`${filepath}/demo.txt`,"text is the node",{flag:"wx"},()=>{
//   console.log("file created")
// })

dotenv.config()

// const name=process.argv[1] || "praveen"
// console.log(name)   

// console.log(process)
// const port = process.env.PORT ||3000
// console.log(port)

const working =process.cwd()
const archk= process.arch  //<---enna vena podalam to proces platform any where in cmd-->//
console.log(working)
console.log(archk)