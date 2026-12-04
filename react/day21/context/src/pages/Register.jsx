import { useState } from "react"
import { useNavigate} from "react-router-dom"

const Register =()=>{

    const [mydata,setMyData]=useState({username:"",useremail:"",userpassword:""})

    const navigate=useNavigate()

    const hanldeChange=(e)=>{
        e.preventDefault()
        setMyData((p)=>({...p,[e.target.name]:e.target.value}))

    }

      const handleSubmit=(e)=>{
        e.preventDefault()

        const obj ={id:Date.now(),name:mydata.username,email:mydata.useremail,password:mydata.userpassword}

        const getdata=JSON.parse(localStorage.getItem("newdata"))  || []
        getdata.push(obj)

        localStorage.setItem("newdata",JSON.stringify(getdata))
        
      setMyData({username:"",userpassword:"" ,useremail:""} )

    alert("Successful register");



       navigate("/")

    }

    return(

        <>
        <div className="bg-gray-200 rounded-xl w-75 justify-center items center flex flex-col p-5 gap-10">

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                <input type="text" placeholder="enter your  name" onChange={hanldeChange} name="username" value={mydata.username} className="border rounded-md"/>
                 <input type="email" placeholder="enter your email" onChange={hanldeChange} name="useremail" value={mydata.useremail} className="border rounded-md"/>
                  <input type="password" placeholder="enter your password" onChange={hanldeChange} name="userpassword" value={mydata.userpassword} className="rounded-md border"/>
                   <input type="submit" value={"Register"} className="bg-red-500 text-white w-20 rounded"/>
            </form>

        </div>
        </>
    )
}
export default Register