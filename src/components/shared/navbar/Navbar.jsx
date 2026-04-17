import React from 'react'; 
import { Home, Clock, BarChart3 } from 'lucide-react'; 
import { NavLink } from 'react-router';
const Navbar = () => {
     return ( 
     <nav className="flex items-center justify-between px-12 py-4 bg-white border-b border-gray-200">
       <div className="flex items-center"> <h1 className="text-2xl font-extrabold tracking-tight"> <span className="text-slate-900">Keen</span> 
       <span className="text-emerald-800">Keeper</span> </h1> </div> 
        <div className="flex items-center space-x-4"> 
         <NavLink to="/" className={({isActive})=>isActive ? "bg-emerald-900 rounded-full": "bg-blue-600 rounded-full"}>
         <button className="flex items-center gap-2 text-white  px-1 cursor-pointer"> <Home size={20} /> 
         <span className="text-[15px] font-medium">Home</span> </button> </NavLink>
         <NavLink to="/timeline" className={({isActive})=>isActive ? "bg-emerald-900 rounded-full": "bg-blue-600 rounded-full"}>
         <button className="flex items-center gap-2 text-white px-1 cursor-pointer"> <Clock size={20} /> 
         <span className="text-[15px] font-medium">Timeline</span> </button> </NavLink>
         <NavLink to="/stats" className={({isActive})=>isActive ? "bg-emerald-900  rounded-full": "bg-blue-600  rounded-full"}>
         <button className="flex items-center gap-2 text-white px-1 cursor-pointer"> <BarChart3 size={20} /> 
         <span className="text-[15px] font-medium">Stats</span> </button> </NavLink>
        </div> 
        </nav>
    );
 };
 export default Navbar;