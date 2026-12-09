import { useCallback, useEffect, useState } from "react";

const Products = () => {

    const [count,setCount]=useState(0)

    const handleInc=useCallback(()=>{
            setCount((p)=>p+1)
    },[])

    const handleDec=useCallback(()=>{
                 setCount((p)=>p-1)
    },[])

    const handleRes=useCallback(()=>{
           setCount(0)
    },[])


    useEffect(()=>{
        console.log("increment function is changed")
    },[handleInc])

       useEffect(()=>{
        console.log("decrement function is changed")
    },[handleDec])
    
       useEffect(()=>{
        console.log("reset function is changed")
    },[handleRes])
    

    return (

        <>
             <div>
                {count}
             </div>

            <div>
                <button onClick={handleInc}>Increment</button>
                <button onClick={handleDec}>Increment</button>
                <button onClick={handleRes}>Increment</button>


            </div>
        </>
    )
};
export default Products;