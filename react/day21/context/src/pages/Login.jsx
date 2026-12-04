import { useContext, useState } from "react"
import { useNavigate,Link } from "react-router-dom"
import Authcontext from "../context/Authcontext"

const Login =()=>{

    const {user,setUser}=useContext(Authcontext)
const navigate=useNavigate()
    const [mydata,setMyData]=useState({username:"",useremail:"",userpassword:""})

    

    const hanldeChange=(e)=>{
     
        setMyData((p)=>({...p,[e.target.name]:e.target.value}))

    }

      const handleSubmit=(e)=>{
          e.preventDefault()
      

        const getdata=JSON.parse(localStorage.getItem("newdata"))  || []
         const finding =getdata.find((e,i)=>e.email==mydata.useremail && e.password==mydata.userpassword)
              


             if(!finding){
                alert("invalid user")
                return
             }
                 setUser(finding)
                    alert("successful login")
                      setMyData({username:"",userpassword:"" ,useremail:""} )
                  navigate("/dashboard")
                  
           
    }

    return(
        <>


        <div className="bg-gray-200 rounded-xl w-75 justify-center items center flex flex-col gap-10 p-5">
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                 <input type="email" placeholder="enter your email" onChange={hanldeChange} name="useremail" value={mydata.useremail} className="border rounded-md" />
                  <input type="password" placeholder="enter your password" onChange={hanldeChange} name="userpassword" value={mydata.userpassword }className="border rounded-md" />
                    <input type="submit" value={"Login"} className="bg-red-500 text-white w-20 rounded"/>
               </form>

               <p>you have no account pls ?<Link to="/register"className="bg-red-500 text-white w-20 rounded">Register</Link></p>
        </div>
        </>
    )
}
export default Login