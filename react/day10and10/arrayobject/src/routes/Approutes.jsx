import { Route, Routes } from "react-router-dom";
import Array from "../pages/Array";
import Object from "../pages/Object";
import Arrayofobject from "../pages/Arrayofobject";
import Navbar from "../components/Navbar";
import Arrobjta from "../pages/Arrobjta";
import Task3 from "../pages/Task3";
import Task2 from "../pages/Task2";
import Task1 from "../pages/Task1";

const Approutes = () => {

  return (
    <>
      <div>

        <Navbar />
        <Routes>

          <Route path="/" element={<Array />} />
          <Route path="/object" element={<Object />} />
          <Route path="/arrofobj" element={<Arrayofobject />} />
          <Route path="/task" element={<Arrobjta />} />
          <Route path="/task1" element={<Task1 />} />
          <Route path="/task2" element={<Task2 />} />
          <Route path="/task3" element={<Task3 />} />
        </Routes>

      </div>
    </>
  )
};
export default Approutes