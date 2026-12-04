import { useContext } from "react";
import Contexttheme from "../context/Contexttheme";

const Home=()=> {

  const {theme,count}=useContext(Contexttheme)

  return(

    <>
    <div className={theme?"bg-black text-white p-10 justify-center items-center flex h-100":"bg-white  p-10 justify-center items-center flex h-100"}>
       <p>{count}</p>
       <p>this is home page</p>
   
 
    </div>
    </>
  )
};
export default Home