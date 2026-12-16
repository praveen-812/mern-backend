// import path from 'path'
// import fs from  'fs'

import os from 'os'

const task=()=>{
//      const filepath=path.join("day3","task","path.txt")
// console.log(filepath)
// const filename=path.basename(filepath)
// console.log(filename)
// const fileext=path.extname(filepath)
// console.log(fileext)
// const filefolder=path.dirname(filepath)
// console.log(filefolder)

// const filefolder=path.join("day3","task")

// fs.mkdir(filefolder,{recursive:true},()=>{
//     console.log("folder created")

//   })
// const filename=path.join(filefolder,"path.txt")

//     fs.writeFile(filename, "name:praveen\n", {flag:"wx"},() => {
//         console.log("file created")
  
// })
// fs.unlink(filename,()=>{
//     console.log("its deleted")
// })

 console.log("system:",os.platform())
  console.log("hostname:",os.hostname())
   console.log("dictory:",os.homedir())


   const totalRam=os.totalmem()/(1024**3)
   const freeRam=os.freemem()/(1024**3)

   console.log("total ram",totalRam.toFixed(2),"GIB")
    console.log("free ram",freeRam.toFixed(2),"GIB")
}

export default task;