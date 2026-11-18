import { useState } from "react";

const Todo =()=>{

    const [form,setForm] = useState("")
const [saveData,setSaveData] = useState([])
    const handleChange = (e)=>{

       setForm(e.target.value) 
    }

    const handleAdd =()=>{

        const data = {id:Date.now(),form}
        setSaveData((p)=>[...p],form)
        setForm(" ")

    }


    return(

        <>
        <div>
            <h1>{form}</h1>
        
         <input type="text" onChange ={handleChange} className="border rounded mx-10 "/>
         <button onClick={handleAdd}>Add</button>
        </div>

        {form.map((e,i)=>(

         <div key={i}>

            <h1>{e.id}</h1>
            <h2>{e.form}</h2>

         </div>

        ))}

        </>
    )
};
export default Todo;