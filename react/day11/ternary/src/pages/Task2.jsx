import { useState } from "react"

const Task2=()=>{

    const [arr,setArr]=useState(["white","red","black"])
 
    const hanldeclick =()=>{
       setArr([...arr,"blue"])
    }


    return(

        <>
        <div>

    <button onClick={hanldeclick} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to Add</button>
          {
            arr.map((e,i)=>(

                <h2 key={i}>{e}</h2>
            ))
          }
        </div>
        </>
    )
}
export default Task2