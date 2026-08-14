import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { FiGrid, FiBox, FiLayers, FiImage, FiUsers, FiLogOut, FiMenu, FiX, FiShoppingBag } from "react-icons/fi";

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const items = [
    ["Dashboard", "/", FiGrid],
    ["Products", "/Product", FiBox],
    ["Categories", "/Category", FiLayers],
    ["Banners", "/Banner", FiImage],
    ["Users", "/Users", FiUsers],
  ];

  const navClass = ({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${isActive ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"}`;

  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed top-4 left-4 z-40 lg:hidden w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-slate-700" aria-label="Open admin menu"><FiMenu size={22} /></button>
      {open && <div className="fixed inset-0 bg-slate-950/40 z-40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-xl lg:shadow-none transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-full flex flex-col p-5">
          <div className="flex items-center justify-between mb-8">
            <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <span className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-200"><FiShoppingBag size={22} /></span>
              <div><div className="text-xl font-black text-slate-900">Shop<span className="text-indigo-600">Hub</span></div><div className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Admin panel</div></div>
            </Link>
            <button onClick={() => setOpen(false)} className="lg:hidden text-slate-500"><FiX size={22} /></button>
          </div>
          <p className="px-3 mb-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">Management</p>
          <nav className="space-y-1.5">
            {items.map(([label, path, Icon]) => <NavLink key={path} to={path} end={path === "/"} className={navClass} onClick={() => setOpen(false)}><Icon size={19} /><span>{label}</span></NavLink>)}
          </nav>
          <div className="mt-auto">
            <div className="rounded-2xl bg-indigo-50 p-4 mb-4">
              <p className="text-sm font-bold text-slate-800">Store is ready ✨</p>
              <p className="text-xs text-slate-500 mt-1">Manage products, users and promotions from one place.</p>
            </div>
            <Link to="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600" onClick={() => setOpen(false)}><FiLogOut size={19} /> Logout</Link>
          </div>
        </div>
      </aside>
    </>
  );
};
export default Sidebar;
