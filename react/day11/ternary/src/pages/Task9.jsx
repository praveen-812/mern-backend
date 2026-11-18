import { useState } from "react"

const Task9=()=>{
    const [obj,setObj]=useState({name:"praveen",age:0,city:null,phone:undefined})

    return(

        <>
        <div>
            <h2 className=" text-center font-bold mt-5">this is nullish operator</h2>

              <p>{obj.name??"not available"}</p>
              <p>{obj.age??"not available"}</p>
              <p>{obj.city??"not available"}</p>
              <p>{obj.phone??"not available"}</p>
           

            
        </div>
        </>
    )
}
export default Task9