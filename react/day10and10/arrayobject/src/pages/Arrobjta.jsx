import { Link } from "react-router-dom";
const Arrobjta =()=>{

    return(

        <>
        <div>
            <Link to="/task1" className="bg-black text-white rounded w-20 p-2">Task1</Link>
            <Link to="/task2"className="bg-black text-white rounded w-20 p-2">Task2</Link>
            <Link to="/task3"className="bg-black text-white rounded w-20 p-2">Task3</Link>


        </div>
        </>
    )
};
export default Arrobjta;