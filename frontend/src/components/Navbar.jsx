import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <nav className="bg-blue-600 text-white shadow">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-2xl font-bold">
          Task Tracker
        </h1>

        <div className="flex items-center gap-5">

          <span className="font-bold">
            Welcome, {user?.name}
          </span>

          <button
            onClick={logout}
            className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;