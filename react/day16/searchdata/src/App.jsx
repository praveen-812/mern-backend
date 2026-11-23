import { useEffect, useState } from "react";

const App=()=>{
        
  const [state,setState]=useState([])
 


      const fetchData=async()=>{

       try{

        const getData=await fetch("https://dummyjson.com/products")
        let changeData=await getData.json()
        setState(changeData.products)


       }catch(error){
        console.log(error)
       }
          
      }

      useEffect(()=>{
            fetchData()
          },[])
  return(
    <>
    <div>
      {
         state.map((e,i)=>(

          <div key={e.id}>
              <p>{e.title}</p>
              <p>{e.category}</p>
              <p>{e.price }</p>
          </div>
         ))

      }
          
    </div>
    </>
  )
};
export default App;