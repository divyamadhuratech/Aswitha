import { Outlet } from "react-router-dom";
function SalesLayout() {
    return (
        <div className="p-10">
           
            <Outlet />
        </div>
    );
}
export default SalesLayout;