
import path from 'path'
import fs from 'fs'

import os from 'os'


// const filepath=path.join("documents", "reports", "students.txt")
// console.log(filepath)





// const filename =path.basename(filepath)
// console.log(filename)

// const foldername=path.dirname(filepath)
// console.log(foldername)

// const extension=path.extname(filename)
// console.log(extension)


                            //<---task 2---> //
                            

// const folderpath=path.join("task2", "new")

// console.log("folder created")

// const filepath=path.join(folderpath,"students.txt")


// fs.mkdir(folderpath,{recursive:true},()=>{
//     console.log("folder created")
// })
// fs.writeFile(filepath,"name:arun\n",{flag:"wx"},()=>{
//          console.log("file created")
// })

// fs.appendFile(filepath,"course:mern\n",()=>{
//     console.log("updated successfull")
// })


// fs.readFile(filepath,"utf-8",(_,datas)=>{

//     console.log(datas)
// })

// fs.unlink(filepath,()=>{
//     console.log("file delted")
// })


      //<---Task-3---->////


        //<opertion system information>//

     console.log("system:",os.platform())
    console.log("hostname:",os.hostname())
    console.log("directory:",os.homedir())

    //<information bytes>//

    const totalRam=os.totalmem()/(1024**3)
    const freeRam=os.freemem()/(1024**3)
    

    console.log("total Ram:",totalRam.toFixed(2),"GiB")
    console.log("free Ram:",freeRam.toFixed(2),"GiB")