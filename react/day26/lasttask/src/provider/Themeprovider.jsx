import {  useEffect, useState } from "react";
import Themecontext from '../components/context/Themecontext'
const Themeprovider=({children})=>{

    const [theme,setTheme]=useState(true)

    const handleClick=()=>{

        setTheme(!theme)
    }

    useEffect(()=>{
        localStorage.setItem("theme",theme)
    },[theme])

    return(

        <>
        <div>
            <Themecontext.Provider value={{theme,handleClick}}>
                       {children}
            </Themecontext.Provider>

        </div>
        </>
    )
};
export default Themeprovider