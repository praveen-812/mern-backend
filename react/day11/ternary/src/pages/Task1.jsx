import { useState } from "react"

const Task1=()=>{
   

    const [lang,setLang] =useState(["hmtl","js","css","tailwindcss","react"])

  


    return(

        <>
        <div>

          {

              lang.map((e,i)=>(
                <h2 key={i}>{e}</h2>

        
    ))
          }

            
        </div>
        </>
    )
}
export default Task1