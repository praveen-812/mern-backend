import { useEffect, useState } from "react";

const  Dashboard=( )=>  {


  const [userdata,setUserData]=useState({})
  const getdata=()=>{
    const getdata= JSON.parse|(localStorage.getItem("isActive"))
    setUserData(getdata)
  }
  useEffect(()=>{

    getdata()
  },[])
  return  (
       < >
       <div>
        <p>{userdata.userName}</p>
        p
        
       </div>
       </>
  )
};
export  default Dashboard; 