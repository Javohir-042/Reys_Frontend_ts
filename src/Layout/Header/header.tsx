import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-white shadow-sm mb-6">
      <nav className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">
        <h1 className="text-2xl font-black text-blue-600 italic tracking-tighter">
          AIRPORT
        </h1>
        <ul className="flex gap-10 font-bold text-gray-500">
          <li>
            <NavLink
              to="/users"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-400"
              }
            >
              Users
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/flights"
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                  : "hover:text-blue-400"
              }
            >
              Flights
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
export default Header;
