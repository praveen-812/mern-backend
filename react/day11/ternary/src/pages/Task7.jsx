import { useState } from "react"

const Task7=()=>{

      const [arrobj,setArrObj]=useState(
        [{id:1,brand:"oppo",price:50000},
        {id:2,brand:"redmi",price:40000},
        {id:3,brand:"iphone",price:90000} ])

        const add=()=>{
            setArrObj([...arrobj,{id:4,brand:"vivo",price:45000}])
        }
        const update=()=>{
            setArrObj(
                arrobj.map((e,i)=>e.id==2 ?{...e,price:30000}:e)
            )
        }
        const deleted=()=>{
            setArrObj(arrobj.filter((e,i)=>e.id !==3?e:""))
        }

    return(

        <>
        <div>

           <button onClick={add} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to Add</button>
           
           <button onClick={update} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to update</button>
           
           <button onClick={deleted} className=" bg-black text-white p-2 rounded-md w-20 justify-center items-center flex">click to delete</button>
            
        
        {
            arrobj.map((e,i)=>(
                <div key={i}>
                    <p>{e.id}</p>
                    <p>{e.brand}</p>
                    <p>{e.price}</p>
                </div>
            ))
        }
        
        </div>
        </>
    )
}
export default Task7