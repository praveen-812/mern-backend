import { useState } from "react"

const Task4=()=>{

    const [city,setCity]=useState(["chennai","banglore","sivagagai","manamadurai"])
        const handleclick=()=>{
             setCity(city.filter((e)=>e !=="chennai"?e:""))
        }

    return(

        <>
        <div>

      <button onClick={handleclick} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to delete</button>

            {

            city.map((e,i)=>(
                <p key={i}>{e}</p>
             ))
            }
        </div>
        </>
    )
}
export default Task4