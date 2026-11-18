import { Link } from "react-router-dom";
const Navbar =()=>{

    return(

        <>
        <div className="bg-yellow-400 flex flex-between p-3 rounded">
          <div>
            logo
          </div>
          <div >
               <Link to="/">Todo</Link>
          </div>

        </div>
        </>
    )
};
export default Navbar;