import { useContext } from "react";
import { Link } from "react-router-dom";
import Themecontext from "./context/Themecontext";




const Navbar = () => {
    const {theme,handleClick}=useContext(Themecontext)

   

    return (
        <>
        <div className={theme?"bg-black text-white p-2 rounded-lg flex justify-center items-center gap-10":"bg-white  p-2 rounded-lg flex justify-center items-center gap-10"}>
            <div>
                logo
            </div>
            
            <div className=" flex justify-center gap-10">

                <Link to="/">Home</Link>
                <Link to="/contact">Contact</Link>
                <Link to="/about">About</Link>
                    <button onClick={handleClick}>{theme?"light":"dark"}</button>
            </div>
        </div>
        </>
    )
};
export default Navbar