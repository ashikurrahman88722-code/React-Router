import React, { useState } from "react";
import { NavLink } from "react-router";
import { Home, Clock, BarChart3, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-6 md:px-12 py-4">
      <div className="flex items-center justify-between">
        
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="text-slate-900">Keen</span>
          <span className="text-emerald-800">Keeper</span>
        </h1>

        <div className="hidden md:flex items-center space-x-4">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-full px-3 py-1"
                : "bg-blue-600 rounded-full px-3 py-1"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <Home size={20} />
              <span className="text-sm font-medium">Home</span>
            </div>
          </NavLink>

          <NavLink
            to="/timeline"
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-full px-3 py-1"
                : "bg-blue-600 rounded-full px-3 py-1"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <Clock size={20} />
              <span className="text-sm font-medium">Timeline</span>
            </div>
          </NavLink>

          <NavLink
            to="/stats"
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-full px-3 py-1"
                : "bg-blue-600 rounded-full px-3 py-1"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <BarChart3 size={20} />
              <span className="text-sm font-medium">Stats</span>
            </div>
          </NavLink>
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col mt-4 space-y-3 md:hidden">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-lg px-4 py-2"
                : "bg-blue-600 rounded-lg px-4 py-2"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <Home size={20} />
              <span>Home</span>
            </div>
          </NavLink>

          <NavLink
            to="/timeline"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-lg px-4 py-2"
                : "bg-blue-600 rounded-lg px-4 py-2"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <Clock size={20} />
              <span>Timeline</span>
            </div>
          </NavLink>

          <NavLink
            to="/stats"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              isActive
                ? "bg-emerald-900 rounded-lg px-4 py-2"
                : "bg-blue-600 rounded-lg px-4 py-2"
            }
          >
            <div className="flex items-center gap-2 text-white">
              <BarChart3 size={20} />
              <span>Stats</span>
            </div>
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;