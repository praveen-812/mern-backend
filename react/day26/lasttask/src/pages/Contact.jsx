import { useContext } from "react";
import Themecontext from "../components/context/Themecontext";


const Contact = () => {
    const {theme,handleClick}=useContext(Themecontext)

    return (
        <>
            <div className={theme?"bg-black text-white flex justify-center items-center h-100":"bg-white rounded shadow-black-lg flex justify-center items-center h-100"}>
                                                          this is contact age
        </div>
        </>
    )
};
export default Contact