import {  useState } from "react";
import Authcontext from '../context/Authcontext'


const Authprovider=({children})=>{

    const [user,setUser] =useState(null)

    return(
        <>
        <div>

            <Authcontext.Provider value={{user,setUser}}>

                {children}
            </Authcontext.Provider>

        </div>
        </>
    )
};
export default Authprovider