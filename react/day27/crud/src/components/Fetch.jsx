import { useState } from "react";

const Fetch=()=>{

    const [savedata,setSaveData]=useState([])

    const fetchdata=async()=>{

        try{

            const getData=await fetch(" https://jsonplaceholder.typicode.com/users")
            const change= await getData.json()
            const key=Object.keys(change).find((e)=>Array.isArray(change[e]))
             setSaveData(change[key])
        }catch(error){
            console.log(error)
        }finally{
            setLoading(false)
        }
    }


    return(
        <>
        <div>
            {
                savedata.map((e,i)=>{
                    <div key={i}>
                        <p>{e.name}</p>
                        <p>{e.email}</p>
                        <p>{e.phone}</p>
                        <p>{e.city}</p>
                        <p>e.company</p>

                    </div>
                })
            }


        </div>
        </>
    )
};
export default Fetch;