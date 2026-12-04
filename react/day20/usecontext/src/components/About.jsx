import { useContext } from "react";
import Contexttheme from "../context/Contexttheme";

const About=()=> {

  const {theme,handleChange}=useContext(Contexttheme)

  return(

    <>
    <div className={theme?"bg-black text-white p-10 justify-center items-center flex h-100":"bg-white  p-10 justify-center items-center flex h-100"}>

      <p>this is about page</p>

      <button onClick={handleChange}>{theme?"light":"dark"}</button>
    </div>
    </>
  )
};
export default About