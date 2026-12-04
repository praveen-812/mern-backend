import { useContext } from 'react';
import {Link} from 'react-router-dom'
import Contexttheme from '../context/Contexttheme';
const Navbar=()=> {

  const {theme,handleChange}=useContext(Contexttheme)

  return(

    <>
    <div className={theme?"bg-black text-white p-5 rounded flex justify-center items-center gap-10":"bg-white  p-5 rounded flex justify-center items-center gap-10"}>

      <div>
        logo
      </div>
      <div className="flex gap-10">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        <button onClick={handleChange}>{theme?"light":"dark"}</button>
      </div>
        
      
    </div>
    </>
  )
};
export default Navbar