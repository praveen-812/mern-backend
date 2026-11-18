import { useState } from "react";

const Task1=()=>{
     
 const [arr,setArr]=useState([
  { id: 1, name: "Arun", salary: 25000 },
  { id: 2, name: "Bala", salary: 45000 },
  { id: 3, name: "Kumar", salary: 60000 },
  { id: 4, name: "Vijay", salary: 35000 },
  { id: 5, name: "Priya", salary: 55000 }
])

const handleFilter=()=>{
    const copy=[...arr]
    const filter=copy.filter((e,i)=>e.salary>40000)
    setArr(filter)

}


    return(

        <>
     <div>

           <div className="flex gap-10">
           { arr.map((e,i)=>(
                <div key={i} className=" bg-blue-300 text-center rounded w-30 gap- flex flex-col">

                    <p>{e.name}</p>
                    <p>{e.salary}</p>
                </div>
            ))}
            
          <div>
            <button className=" bg-black text-white rounded p-2 w-20" onClick={handleFilter}>filter</button>
          </div>

        </div>
     </div>
        </>
    )
};
export default Task1