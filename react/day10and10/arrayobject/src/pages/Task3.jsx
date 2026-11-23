import { useState } from "react";

const Task3=()=>{
     const data=[
  { id: 1, name: "Arun", marks: 75 },
  { id: 2, name: "Bala", marks: 85 },
  { id: 3, name: "Kumar", marks: 65 }
]
const [arr,setArr]=useState(data)
    const handleAdd=()=>{

          const copy=[...arr]
      const value= { id: 4, name: "Priya", marks: 90 }
      copy.push(value)
      setArr(copy)

    }
      
const handleUpdate=()=>{

      const copy= arr.map((e,i)=>{
        if(e.name=="Bala"){
            
            return{...e, marks:90}
        }
        return e
        
     })

          setArr(copy)
}
const handleDelete=()=>{


}



    return(

        <>
        <div>
            {
                arr.map((e,i)=>(
                    <div key={e.id}  className="bg-yellow-700 text-white p-2 rounded  w-20 ">
                        <p>{e.name}</p>
                        <p>{e.marks}</p>

                    </div>
                ))
            }
            <button onClick={handleAdd} className="bg-red-700 text-white p-2 rounded  w-20 ">Add</button>
            <button onClick={handleUpdate} className="bg-red-700 text-white p-2 rounded  w-20 ">update</button>
            <button onClick={handleDelete} className="bg-red-700 text-white p-2 rounded  w-20 ">delete</button>

        </div>
        </>
    )
};
export default Task3