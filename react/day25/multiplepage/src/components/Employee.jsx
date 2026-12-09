
import React from "react";
const Employee=({data})=>{

console.log('employee is running')
  

    return(

    <>
    <div>
        {
            data.map((e,i)=>(

                <div key={i}>
                    <p>{e.name}</p>
                    <p>{e.age}</p>
                    <p>{e.department}</p>
                </div>
            ))
        }

    </div>
    </>
    )
};
export default React.memo(Employee);