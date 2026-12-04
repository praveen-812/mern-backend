
import { Routes, Route } from "react-router-dom";
import Authlayout from "../layouts/Authlayout";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Register from "../pages/Register";

const Authroutes = () => {
  return (
    <>
      <Routes>
        <Route element={<Authlayout />}>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
         
        </Route>
     <Route path="/register" element={<Register/>} />
      
      </Routes>
    </>
  );
};

export default Authroutes;
