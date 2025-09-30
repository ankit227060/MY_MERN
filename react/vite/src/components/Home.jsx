
import { Link,Outlet } from "react-router-dom";
function Home() {

    return (
        <div className="w-screen bg-slate-300 h-screen">
            <nav className="bg-blue-300 h-32 items-center flex justify-evenly text-2xl">
                <Link to="/body"> {/* using link tag instead of a tag to avoid page reload */}
                <h1>Logo</h1>
                </Link>
                <div className="flex gap-10">
                    <Link to={"/resume"}>
                       <p>Resume</p> 
                    </Link>
                    <Link to={"/project"}>
                       <p>Projects</p> 
                    </Link>
                    <Link to={"/about"}>
                       <p>About us</p> 
                    </Link>
                    <Link to={"/contact"}>
                       <p>Contact</p> 
                    </Link>
                </div>
            </nav>
            <Outlet/> {/* used to render the other route inside the home route component. */}
        </div>
    )
}
export default Home;