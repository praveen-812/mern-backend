import { useState } from "react";
import Contexttheme from '../context/Contexttheme'

const Contextprovider=({children})=> {


  const [theme,setTheme]=useState(true)
  const [count,setCount]=useState(0)

  const handleChange=()=>{

    setTheme(!theme)
    setCount((P)=>P+1)
  }

  return(

    <>
    <div>
      <Contexttheme.Provider value={{theme,handleChange,count}}>
          {children}
      </Contexttheme.Provider >

      
    </div>
    </>
  )
};
export default Contextprovider