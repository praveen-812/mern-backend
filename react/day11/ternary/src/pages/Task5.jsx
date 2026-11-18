import { useState } from "react"

const Task5=()=>{

    const [obj,setobj]=useState({name:"praveen",age:26, city:"chennai"})
      const handleclick=()=>{
        setobj({...obj,country:"india"})
      }
    return(

        <>
        <div>

            <h2 className="font-bold text-center ">object add</h2>
 <button onClick={handleclick} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to Add</button>


        <p>{obj.name}</p>
        <p>{obj.age}</p>
        <p>{obj.city}</p>
        <p>{obj.country}</p>


            
        </div>
        </>
    )
}
export default Task5