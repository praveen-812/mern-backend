import { useCallback, useState } from "react";
import Counter from "./Counter";
import Employee from "./Employee";

const Parent=()=>{

      const [count,setCount]=useState(0)
    
    const [employee,setEmployee]=useState([

        {name:"praveen",age:25,department:"react"},
        {name:"santhosh",age:21,department:"js"},
        {name:"bharthi",age:20,department:"react"},
        {name:"deepan",age:26,department:"mangodb"},
        {name:"sri Akash",age:25,department:"sql"}
    ])

    const handleInc=useCallback(()=>{

        setCount((p)=>p+1)

    },[])
    const handleDec=useCallback(()=>{

        setCount((p)=>p-1)

    },[])


    return(

        <>
        <div>
            <Counter count={count} handleInc={handleInc}  handleDec={handleDec}/>
             <Employee data={employee}/>
        </div>
        </>
    )
};
export default Parent