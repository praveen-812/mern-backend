import { useState } from "react"

const Task6=()=>{
   const [obj,setObj]=useState({model:"reno 6",brand:"oppo",price:60000,color:"blue"})

   const update=()=>{
    setObj({...obj,price:50000})
   }
   const deleted =()=>{
    setObj({...obj,color:" "})

   }
    return(

        <>
        <div>

            <h2 className="text-center font-bold">this is obj delete and update</h2>
        <button onClick={update} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to update</button>
        <button onClick={deleted} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to delete</button>

            <p>{obj.model}</p>
            <p>{obj.brand}</p>
            <p>{obj.price}</p>
            <p>{obj.color}</p>
        </div>
        </>
    )
}
export default Task6