import React, { useState } from "react";
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navItems = [
    ["Home", "/"],
    ["Categories", "/Categories"],
    ["Featured", "/FeaturedProducts"],
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="bg-slate-950 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex justify-between items-center gap-4">
          <p>Free shipping on orders over ₹999</p>
          <div className="hidden sm:flex items-center gap-4 text-slate-300">
            <Link to="/login" className="hover:text-white">Login</Link>
            <Link to="/Register" className="hover:text-white">Create account</Link>
          </div>
        </div>
      </div>

      <nav className="bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto h-[72px] px-4 sm:px-6 flex items-center gap-6">
          <Link to="/" className="shrink-0 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            Shop<span className="text-indigo-600">Hub</span>
          </Link>

          <div className="hidden lg:flex items-center gap-7 ml-6">
            {navItems.map(([label, path]) => (
              <NavLink key={path} to={path} className={({ isActive }) => `text-sm font-semibold transition ${isActive ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"}`}>
                {label}
              </NavLink>
            ))}
            <button className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-indigo-600">
              More <FiChevronDown size={14} />
            </button>
          </div>

          <div className="hidden md:flex flex-1 max-w-md ml-auto items-center rounded-full bg-slate-100 border border-transparent focus-within:border-indigo-300 focus-within:bg-white px-4 py-2.5 transition">
            <FiSearch className="text-slate-400" />
            <input aria-label="Search products" placeholder="Search products..." className="ml-3 w-full bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400" />
          </div>

          <div className="ml-auto md:ml-0 flex items-center gap-3 sm:gap-4">
            <button aria-label="Wishlist" className="icon-btn relative"><FiHeart size={20} /><span className="badge badge-red">2</span></button>
            <button aria-label="Shopping cart" className="icon-btn relative"><FiShoppingCart size={20} /><span className="badge">3</span></button>
            <Link to="/login" aria-label="Account" className="hidden sm:flex icon-btn"><FiUser size={20} /></Link>
            <button aria-label="Open menu" onClick={() => setOpen(!open)} className="lg:hidden icon-btn">{open ? <FiX size={24} /> : <FiMenu size={24} />}</button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 shadow-lg">
            <div className="md:hidden flex items-center rounded-xl bg-slate-100 px-4 py-3 mb-4">
              <FiSearch className="text-slate-400" />
              <input placeholder="Search products..." className="ml-3 w-full bg-transparent outline-none text-sm" />
            </div>
            <div className="grid gap-1">
              {navItems.map(([label, path]) => (
                <Link key={path} to={path} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">{label}</Link>
              ))}
              <Link to="/login" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">Login</Link>
              <Link to="/Register" onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-600">Create account</Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
