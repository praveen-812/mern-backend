import { useState } from "react"

const Task8=()=>{
    const [isactive,setIsActive]=useState(false)
    const handleClick =()=>{
        setIsActive(!isactive)
    }

    return(

        <>
        <div>
            <p>{isactive?"Active":"Inactive"}</p>



            <button onClick={handleClick} className="bg-black p-2 rounded 8 w-20 text-white">click</button>
        </div>
        </>
    )
}
export default Task8