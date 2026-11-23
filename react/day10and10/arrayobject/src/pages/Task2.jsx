import { useState } from "react";

const Task2=()=>{
     
      const data=[
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 500 },
  { id: 3, name: "Keyboard", price: 1500 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Headphone", price: 2000 }
]
const [arr,setArr]=useState(data)
const [total,setTotal]=useState(0)
    const hanldeClick=()=>{
        const total = arr.reduce((sum, e) => sum + e.price, 0);
        setTotal(total)
    }
    return(

        <>
        <div>
           <div className="flex justify-center items-center gap-20 mt-10">

             {
                arr.map((e,i)=>(
                    <div key={i} className="bg-blue-300 rounded border p-2">
                         <p>{e.name}</p>
                         <p>{e.price}</p>   
                    </div>
                ))

            }
            <button onClick={hanldeClick}>reduce</button>
            {total}
           </div>

        </div>
        </>
    )
};
export default Task2