import { useEffect, useState } from "react";

// const Button=()=>{
      
//     const [time,setTime] =useState(0)
//     const [savetime,setSaveTime] =useState(null)
//     const handleClick=()=>{
//          if(time){
//             clearInterval(savetime)
//             setSaveTime(null)
//             return
//          }

         
//           let run =setInterval(()=>{
//             setTime((p)=>p+1)
//           },1000)
            
//           setSaveTime(run)
    

//     }

//     return(
//         <>
//         <div>

//            <h3>count:{time}</h3>
          
//             <button onClick={handleClick}>{savetime?"start":"stop"}</button>
         
//         </div>
//         </>
//     )
// };
// export default Button;

const Button=()=>{

    const [count,setCount]=useState(0)
    const [store,setStore]=useState(null)

useEffect(()=>{

      const run=setInterval(()=>{
          setCount((p)=>p+1)
    },1000)

    setStore(run)
     
    },[])

    const handleClick=()=>{

      if(count){
        clearInterval(count)
        setStore(null)
        return
      }

  

}

    return(
        <>
        <div>
             <h2>count:{count}</h2>
             <button onClick={handleClick}>stop</button>

        </div>
        </>
    )
};
export default Button;