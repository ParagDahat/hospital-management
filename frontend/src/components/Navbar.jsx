import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 shadow p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl text-blue-600"><img className="w-30" src="https://www.cluematrix.com/static/media/clue_final_1_10.990eebdcc6a8936f1baf.png" alt="" /></Link>

      <div>
        {!user ? (
          <Link to="/login" className="px-4 py-2 bg-blue-500 text-white rounded">
            Login
          </Link>
        ) : (
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
