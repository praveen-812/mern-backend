import { useEffect, useMemo, useState } from "react";

const Fetchdata=()=>{
  const [savedata,setSaveData]=useState([])
  const [search,setSearch]=useState("")
  const [cat,setCat]=useState("")
  const [loading,setLoading]=useState(true)
    const fetchData=async()=>{
        try{

            const getdata=await fetch("https://dummyjson.com/products")
            const change= await getdata.json()
            const key=Object.keys(change).find((e,i)=>Array.isArray(change[e]))
            setSaveData(change[key])

        }catch(error){
            console.log(error)
        }finally{
            setLoading(false)
        }
    }

    let copy=[...savedata]
    
    const duplicate=[...new Set(savedata.map((e,i)=>e.category))]

    const data=useMemo(()=>{

        copy=copy.filter((e,i)=>(e.title.toLowerCase()).includes(search.toLowerCase()))

        if(cat){
            copy=copy.filter((e,i)=>e.category == cat)
        }

        return copy
    },[savedata,search,cat])

    useEffect(()=>{

        fetchData()
    },[])

    return(

        <>

        {loading?<p>loading</p>:null}
        <div>
            <input type="search" placeholder="search..." onChange={(e)=>setSearch(e.target.value)} />

            <select  onChange={(e)=>setCat(e.target.value)}>
                <option value="">select one...</option>
                {
                   duplicate.map((e,i)=>(
                    <option value={e} key={i}>{e}</option>
                   ))
                }
            </select>

            <div>
                {
                    data.length==0?(<p>no product founded</p>):(
                         data.map((e,i)=>(
                        <div key={i}>
                            <p>{e.title}</p>
                            <p>{e.price}</p>

                        </div>
                    ))
                    )
                   
                }
            </div>


        </div>
        </>
    )
};
export default Fetchdata;