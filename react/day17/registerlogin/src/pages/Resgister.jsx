import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const   Resgister=( )=>  {

        const [savedata ,setSaveData]=useState({userName:"", userEmail:"", userPassword:""})
        const navigate=useNavigate()
    const handleChange=(e)=>{
        setSaveData ((p)=>({...p,[e.target.name]:e.target.value }) )
    }

   const handleSubmit=(e)=> {
    e.preventDefault()
    if(!savedata.userName || !savedata.userEmail || !savedata.userPassword){
        alert("please fill the data's ")
        return
    }

    const obj = {id:Date.now(),userName:savedata.userName,userEmail:savedata.userEmail,userPassword:savedata.userPassword}
     let getdata= JSON.parse(localStorage.getItem("authdata")) || []
     const checkemail= getdata.find((e,i)=>e.userEmail==savedata.userEmail)
     if(checkemail){
        alert("already use this email")
        return
     }
   

     getdata.push(obj)
   localStorage.setItem("authdata",JSON.stringify(getdata))
   alert("successfully register")
   setSaveData({userName:"", userEmail:"", userPassword:""})
   navigate("/")
    }


  return  (
       < >
       <div>

        <form  onSubmit={handleSubmit}  className="flex flex-col rounded-lg p-5 justify-center items-center bg-gray-200 w-100  gap-5 mx-115 mb-5">
            <input  className=" border rounded-lg text-center p-2"  type="text"  onChange={handleChange}  value={savedata.userName} name="userName" placeholder="enter your name"/>
        <input  className=" border rounded-lg text-center p-2" type="email"  onChange={handleChange}  value={savedata.userEmail} name="userEmail" placeholder="enter your email"/>
        <input  className=" border rounded-lg text-center p-2" type="password"  onChange={handleChange}  value={savedata.userPassword} name="userPassword" placeholder="enter your password"/>
        <input  className="bg-red-700 text-white p-3 rounded-lg w-20 text-center" type="submit" value={"Resgister"} />
        </form>
        <p  className="mx-120">if your already have data ?<Link to='/'  className="bg-red-400 text-white p-3 rounded-lg w-20 text-center">Login</Link></p>
       </div>
       </>
  )
};
export  default Resgister; 