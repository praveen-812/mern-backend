import { useState } from "react"

const Task3=()=>{
    
    const [arr,setArr] =useState(["apple", "guva","grape","papaya"])
    
    const handleclick=()=>{
        setArr(arr.map((e)=>e=="apple"?"mango":e))
    }
    return(

        <>
        <div>

             <button onClick={handleclick} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to update</button>
      {
          arr.map((e,i)=>(
            <p key={i}>{e}</p>
          ))


      }


            
        </div>
        </>
    )
}
export default Task3