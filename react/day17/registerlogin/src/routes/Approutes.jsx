import { Route, Routes } from "react-router-dom";
import Resgister from "../pages/Resgister";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";

const  Approutes=()=> {


    return(

        <>
        <div>
            <Routes>
                <Route path="/" element={<Login/>}/>
                 <Route path="/resgister" element={<Resgister/>}/>
                  <Route path="/dashboard" element={<Dashboard/>}/>
            </Routes>

        </div>
        </>
    )
};
export default Approutes;