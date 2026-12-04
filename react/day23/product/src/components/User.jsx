import { useEffect, useMemo, useState } from "react";

const user =()=>{
     
    const [savedata,setSaveData]=useState([])
    const [search,setSearch]=useState("")
    const [cat,setCat]=useState("")
    const [male,setMale]=useState(0)
    const [female,setFemale]=useState(0)

    const fetchData=async()=>{

        try{

            const getData=await fetch("https://dummyjson.com/users")
            const changeData=await getData.json()
         console.log(changeData)

            const key = Object.keys(changeData).find((e)=>Array.isArray(changeData[e]))
                  
            setSaveData(changeData[key]) 
           
        }catch(error){
            console.log(error)
        }
    }
    useEffect(()=>{

        fetchData()
    },[])

    let copy=[...savedata]

    const  gender = [...new Set(savedata.map((e)=>e.gender))]


    const thanuMemo=useMemo(()=>{
            
            copy=copy.filter((e)=>e.firstName.toLowerCase().includes(search.toLowerCase()))

            if(cat){
                copy=copy.filter((e)=>e.gender==cat)
            }
            return copy
    },[search,savedata,cat])


     const hanldesort =()=>{
          let sort=  copy.sort((a,b)=>a.age - b.age)
             setSaveData(sort)
     }
     const handleMale=()=>{
         let count =savedata.filter((e)=>e.gender==="male")
          setMale(count.length)
     }
  const handleFemale=()=>{
           let count =savedata.filter((e)=>e.gender==="female")
           setFemale(count.length)
  }

    return(

        <>

        <div>
            <input type="text" placeholder="search your name" onChange={(e)=>setSearch(e.target.value)} />
        </div>

        <select onChange={(e)=>setCat(e.target.value)}>

            <option value="">select gender</option>
            {
                gender.map((e,i)=>(
                    <option value={e}  key={i}>{e}</option>
                ))
            }
        </select>

        <button onClick={hanldesort}>Sort</button>
        <button onClick={handleMale}>male</button>
        <button onClick={handleFemale}>female</button>

         <div>
                <h2>male:{male}</h2>
                <h2>female:{female}</h2>
            </div>

        <div>

           
            {

                thanuMemo.map((e,i)=>(

                    <div key={i}>
                        <p>{e.firstName}</p>
                        <p>{e.age}</p>
                        <p>{e.gender}</p>
                    </div>
                ))
            }

        </div>
        </>
    )
};
export default user;