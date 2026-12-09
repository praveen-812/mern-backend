

import { useState,lazy,Suspense } from "react";

   const Quiz=lazy(()=>import("./components/Quiz"))

const App=()=>{

  const [start,setStart]=useState(false)


  return(
    <>
    <div>
      <h2>lazy loading</h2>
      <button onClick={()=>setStart(true)}>start quiz</button>
      
    {start && (
    <Suspense fallback={<h2>Loading quiz...</h2>}>
        <Quiz />
    </Suspense>
     )}
    </div>

    </>
  )
};
export default App;