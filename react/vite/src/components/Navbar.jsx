// To understand class component.
import { Outlet, Link } from "react-router-dom";

function Navbar() {
    return (
        <div>
            <Link to={"/"} className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-blue-600 "> 
                <button>Function Component</button>
            </Link>
            <Link to={"/ClassCom"} className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-blue-600">
                <button>Class Component</button>
            </Link>
            <Outlet/>
        </div>
    )
}

export default Navbar