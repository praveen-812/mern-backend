
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {

  const [savedata, setSaveData] = useState({ userEmail: "", userPassword: "" })
  const navigate = useNavigate()
  const handleChange = (e) => {
    setSaveData((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.prevenDefault()
    if (!savedata.userEmail || !savedata.userPassword) {
      alert("please fill the data's ")
      return
    }


    let getdata = JSON.parse(localStorage.getItem("authdata")) || []
    const checkemail = getdata.find((e, i) => e.userEmail == savedata.userEmail)
    if (!checkemail) {
      alert("please enter valid email")
      return
    }



    localStorage.setItem("isActive", JSON.stringify(getdata))
    alert("successfully login")
    setSaveData({ serName: "", userEmail: "", userPassword: "" })
    navigate("/dashboard")
  }


  return (
    < >
      <div>

        <form onSubmit={handleSubmit} className="flex flex-col rounded-lg p-5 justify-center items-center bg-gray-200 w-100 gap-5 mx-115 mb-5">

          <input className=" border text-center p-2 rounded-lg" type="email" onChange={handleChange} value={savedata.userEmail} name="userEmail" placeholder="enter your email" />
          <input className=" border text-center p-2 rounded-lg" type="password" onChange={handleChange} value={savedata.userPassword} name="userPassword" placeholder="enter your password" />
          <input className="bg-red-700 text-white p-3 rounded-lg w-20 text-center" type="submit" value={"login"} />
        </form>
        <p className="mx-120">you have no account please register? <Link to='/resgister' className="bg-red-400 text-white p-3 rounded-lg w-20 text-center " >register</Link></p>
      </div>
    </>
  )
};




export default Login; 