import { Link } from "react-router-dom";
const Navbar=()=>{

    return(
        <>
        <div className="flex justify-center items-center gap-20">
            <div>
                logo
            </div>
            <div className="flex gap-15">
                <Link to="/">login</Link>
                <Link to="/dashboard">Dashboard</Link>
               
            </div>

        </div>
        </>
    )
};
export default Navbar