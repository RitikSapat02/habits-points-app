import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass =
    "px-4 py-2 rounded font-medium";

  return (
    <nav className="flex gap-3 bg-white p-3 rounded shadow">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${linkClass} ${
            isActive ? "bg-blue-500 text-white" : "bg-gray-200"
          }`
        }
      >
        Dashboard
      </NavLink>

      <NavLink
        to="/habits"
        className={({ isActive }) =>
          `${linkClass} ${
            isActive ? "bg-blue-500 text-white" : "bg-gray-200"
          }`
        }
      >
        Habits
      </NavLink>

      <NavLink
        to="/rewards"
        className={({ isActive }) =>
          `${linkClass} ${
            isActive ? "bg-blue-500 text-white" : "bg-gray-200"
          }`
        }
      >
        Rewards
          </NavLink>
          
          <NavLink
  to="/stats"
  className={({ isActive }) =>
    `${linkClass} ${
      isActive ? "bg-blue-500 text-white" : "bg-gray-200"
    }`
  }
>
  Stats
</NavLink>

    </nav>
  );
}
