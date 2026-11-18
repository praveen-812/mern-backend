import { useState } from "react";

const Arrayofobject =()=>{

    const [arrOfobj,setArrOfobj]=useState(
        [{name:"react",age:56,salary:50000},
            {name:"node",age:26,salary:40000},
            {name:"mern",age:52,salary:30000},
            {name:"js",age:36,salary:55000}
        ]
    )
    const hanldeAdd=()=> {
        const copy=[...arrOfobj]
        const add=[...copy, {name:"css", age:55,salary:30000}]
        setArrOfobj(add)
    }
    const handleupdate= (userid)=>  { 
         const copy=[...arrOfobj]
         setArrOfobj ( copy. map((e,i)=>i==userid?{...e,age:200}:e) )
    }
    const handledelete=(pro)=> {
        // const copy=[... arrOfobj]
        setArrOfobj((p)=>[...p].filter(( e,i)=>i !==pro))
    }

    return(

        <>
        <div>
<div   className="flex justify-around items-center bg-blue-300 flex-col gap-5 p-5">


            {
                arrOfobj.map((e,i)=>(
                    <div key={i} className=" bg-white rounded-md p-5 flex  gap-4 ">

                        <button onClick={()=>handleupdate(i)}  className="bg-black text-white p-3 rounded w-20"> update</button>

                        <p>{e.name}</p>
                        <p>{e.age}</p>
                        <p>{e.salary}</p>

                        <button onClick={()=> handledelete()}  className="bg-black text-white p-3 rounded w-20"> delete</button>

                    </div>
                ))

            }
            </div>
            <button onClick={hanldeAdd}  className="bg-black text-white p-3 rounded w-20"> add</button>


        </div>
        </>
)};
export default Arrayofobject