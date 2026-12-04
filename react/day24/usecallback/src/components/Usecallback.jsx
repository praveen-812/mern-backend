import { useEffect, useMemo, useState } from "react";
import Productlist from "./Productlist";

const Usecallback=()=>{

    const [savedata,setSaveData]=useState([])
    const [cards,setCards]=useState([]) 
   

    const fetchData=async()=>{

try{
    
        const getdata= await fetch("https://dummyjson.com/products")

        const change =await getdata.json()
              
        const key =Object.keys(change).find((e)=>Array.isArray(change[e]))
            
        setSaveData(change[key])
              console.log(savedata)
}catch(error){
    console.log(error )
}
    }
    useEffect(()=>{

        fetchData()
    },[])

    const addtocard=(product)=>{
      setCards((p)=>[...p,product])
            
    }
     const total=useMemo(()=>{

         return cards.reduce((a,c)=> a+c.price,0)
         
    },[cards])

 
    return(
        <>
        <div>
            <h2> add to card:{cards.length}</h2>
            <h2>total amount{Math.round(total)}</h2>
            {
               savedata.map((e)=>(

                <Productlist key={e.id} data={e} addtocard={addtocard}/>

               ))
            }
        </div>
        </>
    )
};
export default Usecallback