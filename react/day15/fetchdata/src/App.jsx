// // import { useEffect, useState } from "react"

import { useEffect, useState } from "react";
import Button from "./components/button";


const App=()=>{

         const [savedata,setSaveData]=useState([])

    const product= async()=>{

    try{
         
          const getData=await fetch("https://dummyjson.com/products")

             let  changeData=  await getData.json()
                 setSaveData(changeData.products)
              console.log(changeData)
              
            
    }  catch(error){
           console.log(error)

    }
} 
       useEffect(()=>{

        product()
       },[])
  return (
      < >
      
      <div>

           <Button/>
         {
          savedata.map((e)=>(
            <div  key={e.id}>
              <p> {e.title}</p>
              <p>{e.price}</p>

            </div>
          ))
         }

      

      </div>
      </>
  )

} 
export default App


// const App=()=>{
//    const [savedata,setSaveData]=useState([])
//   const product=async()=>{

//     try{
         
//        const getData=await fetch("https://dummyjson.com/products")

//        let changeData=await getData.json()
         
//         setSaveData(changeData)
//         console.log(changeData)

        
//     }catch(error){
//       console.log(error)
//     }
//   }
//   useEffect(()=>[
//     product()
//   ],[])


//   return(
//     <>
//     <div>

//       {
//         savedata.map((e,)=>(
//           <div key={e.id}>
//                <p>{e.title}</p>
//                <p>{e.category}</p>
//                <p>{e.price}</p>
//           </div>
//         ))
//       }



//     </div>
//     </>
//   )

// };
// export default App