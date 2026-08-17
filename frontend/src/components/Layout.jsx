import { useDispatch, useSelector } from "react-redux";
import { useNavigate, NavLink, Outlet } from "react-router-dom";

import { logoutUser } from "../redux/slices/authSlice";

function Layout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {
    const result = await dispatch(logoutUser());

    if (logoutUser.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">

      {/* Sidebar */}

      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col">

        <div className="p-6 border-b border-slate-700">

          <h1 className="text-xl font-bold">
            Employee Management
          </h1>

        </div>

        <nav className="p-4 space-y-2">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `block px-4 py-3 rounded ${
                isActive
                  ? "bg-slate-700"
                  : "hover:bg-slate-800"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/employees"
            className={({ isActive }) =>
              `block px-4 py-3 rounded ${
                isActive
                  ? "bg-slate-700"
                  : "hover:bg-slate-800"
              }`
            }
          >
            Employees
          </NavLink>

        </nav>

        <div className=" p-4 border-t border-slate-700">

          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded hover:bg-slate-800"
          >
            Logout
          </button>

        </div>

      </aside>


      {/* Main Area */}

      <div className="flex-1">

        {/* Navbar */}

        <header className="bg-white border-b px-6 py-4 flex justify-between items-center">

          <div>
            <h2 className="font-semibold text-gray-800">
              Employee Management
            </h2>
          </div>

          <div className="text-sm text-gray-600">
            {user?.name}
          </div>

        </header>


        {/* Page */}

        <main>
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default Layout;