import { useContext, useState } from "react"
import Authcontext from "../context/Authcontext"

const Dashboard =()=>{


    const {user}=useContext(Authcontext)
   
    const [datas,setDatas]=useState({product:"",category:"",price:""})

   const handleChange=(e)=>{
    setDatas((p)=>({...p,[e.target.name]:e.target.value}))
   }
   const handleadd=(e)=>{
    e.preventDefault()

    const obj={id:Date.now(),product:datas.product,category:datas.category,price:datas.price}
     const getdata=JSON.parse(localStorage.getItem("newdatas"))  ||[]
     getdata.push(obj)
     localStorage.setItem("newdatas",JSON.stringify(getdata))

   }

    return(

        <>
        <div className="bg-gray-200 rounded-xl w-75 justify-center items center flex flex-col p-5 gap-10">
            <form onSubmit={handleadd} className="flex flex-col gap-5">
                
            <input type="text" placeholder="enter your product" onChange={handleChange} name="product" value={datas.product} className="border rounded-md" />

            <input type="text" placeholder="enter your category" onChange={handleChange} name="category" value={datas.category} className="border rounded-md" />
            <input type="number" placeholder="enter your price" onChange={handleChange} name="price" value={datas.price} className="border rounded-md" />
             <input type="submit" value={"buy"} className="bg-red-500 text-white rounded w-20"/>
            </form>


        </div>
        </>
    )
}
export default Dashboard;