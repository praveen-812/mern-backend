import { useEffect, useState } from "react"


const UseFetch =(url)=>{
    
    const [savedata,setSaveData]=useState([])
      

         const fetchdata= async()=>{

           try{
    const getdata=await fetch(url)
    let change=await getdata.json()

    const key =Object.keys(change).find((e)=>Array.isArray(change[e]))

    setSaveData(change[key])

  }catch(error){
    console.log(error)
  
  }
}
  useEffect(()=>{
   
    fetchdata()

  },[])
      
   return {savedata}

}
export default UseFetch;