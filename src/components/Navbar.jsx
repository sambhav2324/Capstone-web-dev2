import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex justify-between items-center shadow-md">
            <h1 className="text-xl font-bold">💰 Finance Analyzer</h1>
            <div>
                <Link to="/" className="mr-4 hover:underline">Home</Link>
                <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            </div>
        </div>
    );
}