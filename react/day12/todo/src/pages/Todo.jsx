// import { useState } from "react";

import { useState } from "react";

// const Todo=()=>{

//     const [todo , setTodo]=useState("")
//     const [savedata,setSaveData]=useState([])
//     const [editdata,setEditData]=useState(null)

//    const handleChange=(e)=>{

//       setTodo(e.target.value)
//    }
//   const handleClick = () => {


//     const copy = [...savedata];

//     copy.push(todo);
//     setSaveData(copy);

// };  

//           const handleEdit=(datas,i)=>{

//             setTodo(datas)
//             setEditData(i)
//             setTodo("")
//           }

//           const  handleUpdate=(user)=>{  
//             setSaveData((p)=>[...p].map((e,i)=>i==editdata?todo:e))

//             setTodo("")
//           }

//    const handledelete=()=>{
//        const copy=[...savedata] 
//        setSaveData(copy.filter((e,i)=>i))
//    }



//     return(
//         <>

//         <div>
//               <input type="text"  placeholder="enter your name" onChange={handleChange} value={todo}/>

//              {
//                 editdata==null?<button onClick={handleClick}>add</button>:<button onClick={handleUpdate}>update</button>
//              }


//                 {
//                    savedata.map((e,i)=>(

//                         <div key={i}>

//                             <p>{e}</p>
//                               <button onClick={()=>handledelete(i)}>delete</button>
//                               <button onClick={()=>handleEdit(e,i)}>update</button>
//                         </div>

//                     ))
//                 }

//         </div>
//         </>
//     )
// }
// export default Todo;




 const Todo=()=>{
 

     const [todo,setTodo]=useState("")
     const [savedata,setSaveData]=useState([])
     const [editdata,setEditData]=useState(null)
         const handleData=(e)=>{
            setTodo(e.target.value)
         }
         const handleClick=()=>{
            const copy=[...savedata]
            copy.push(todo)
            setSaveData(copy)
            setTodo("")

         }

         const handleEdit=(data,i)=>{
               
            setTodo(data)
            setEditData(i)
            

         }
         const handleUpdate=()=>{
              setSaveData((p)=>[...p].map((e,i)=>i==editdata?todo:e))
              setTodo("")
              setEditData(null)
         }
         const handleDelete =(userid)=>{

            // const copy=[...savedata]
            // const deletes = copy.filter((e,i)=>i!==userid)
            // setSaveData(deletes)
            
              setSaveData((p)=>[...p].filter((e,i)=>i !==userid) )
         }
        
    return(
        <>
        <div>
           <input type="text" placeholder="enter your name" onChange={handleData} value={todo}/>
          {
            editdata==null? <button onClick={handleClick}>add</button>: <button onClick={handleUpdate}>update</button>
          }
            {
                savedata.map((e,i)=>(

                    <div key={i}>
                        <p>{e}</p>
                        <button onClick={()=>handleEdit(e,i)} className="bg-red-600 text-white p-2 rounded w-20 ">edit</button>
                        <button onClick={()=>handleDelete(i)} className="bg-red-600 text-white p-2 rounded w-20 ">delete</button>

                    </div>
                ))

            }
        </div>
        </>
    )
 }
 export default Todo