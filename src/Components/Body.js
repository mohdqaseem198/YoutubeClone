import Navbar from "./Navbar";
import Aside from "./Aside";
import { Outlet } from "react-router";

const Body = () => {
    return(<div id="Body-section">
        <Navbar />
        <div className="flex">
            <div className="w-[70px] h-screen">
                <Aside />
            </div>
            <div className="w-full">
                <Outlet />
            </div>
        </div>
    </div>)
};

export default Body;