import { useMemo, useState } from "react";

const Student = () => {

    const [search, setSearch] = useState("")
    const [cat,setCat]=useState("")
    const [total,setTotal]=useState(0)
  

    const [savedata, setSaveData] = useState([
        { name: "praveen", departement: "react", salary: 60000 },
        { name: "santhosh", departement: "react", salary: 50000 },
        { name: "arun", departement: "python", salary: 55000},
        { name: "suva", departement: "js", salary: 40000 },
        { name: "anbu", departement: "dot", salary: 45000 },
        { name: "moni", departement: "react", salary: 60000 },
        { name: "thanu", departement: "react", salary: 40000},
        { name: "reni", departement: "react", salary: 80000 },
        { name: "dhana", departement: "express", salary: 44000 },
        { name: "anbupriya", departement: "python", salary: 65000}

    ]
    )





    console.log(savedata)

    const handleChange = (e) => {
        setSearch(e.target.value)

    }

   
   

       
          


    const handleSort = () => {


        let copy = [...savedata]
         

        let sort = copy.sort((a, b) => a.salary - b.salary)
        setSaveData(sort)
    }

    let duplicate = [...new Set(savedata.map((e) => e.departement))]

    const computedData=useMemo(()=>{
            let copy=[...savedata]
         
             copy = copy.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()))

             if(cat){
                copy=copy.filter((e)=>e.departement==cat)
             }

             
                 return copy
    },[search,cat,savedata])




       
    const handletotal=()=>{
           let copys=[...savedata]

          let    copy=   copys.reduce((a,c)=>a+c.salary,0)

          setTotal(copy)

    }
 






    return (
        <>
            <div>

                <div></div>

                <input type="text" placeholder="enter the name" onChange={handleChange} />
                <button onClick={handleSort}>Sort</button>

                <select onChange={(e)=>setCat(e.target.value)}>

                    <option value="">select one</option>
                    {
                        duplicate.map((e, i) => (
                            <option value={e} key={i}>{e}</option>
                        ))
                    }
            
                </select>
                   <button onClick={handletotal}>total salary</button>
            </div>

                   <div>
                       {total}
                   </div>
            <div>
                {
                    computedData.map((e, i) => (

                        <div key={i}>
                            <p>{e.name}</p>
                            <p>{e.salary}</p>
                        </div>
                    ))
                }

            </div>

            <div>

                {
                    computedData.map((e, i) => (

                        <div key={i}>
                            <p>{e.name}</p>

                        </div>
                    ))
                }
            </div>
        </>
    )
};
export default Student;