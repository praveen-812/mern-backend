import { Route, Routes } from "react-router-dom";
import Todo from "../pages/Todo";
import Navbar from "../componenets/Navbar";

const Approutes =()=>{

    return(

        <>
        <div>
            <Navbar/>
            
            <Routes>
                <Route path="/" element={<Todo/>}/>
            </Routes>

        </div>
        </>
    )
};
export default Approutes;