import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  // 1. Dynamic count states
  const [counts, setCounts] = useState({
    users: 0,
    products: 0,
    categories: 0,
    banners: 0,
    totalRevenue: 0
  });
  console.log("counts:", counts);
  

  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to extract array safely from varying backend formats
  const extractArray = (res) => {
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res)) return res;
    if (res.users && Array.isArray(res.users)) return res.users;
    if (res.products && Array.isArray(res.products)) return res.products;
    if (res.categories && Array.isArray(res.categories)) return res.categories;
    if (res.banners && Array.isArray(res.banners)) return res.banners;
    return [];
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        // Parallel API calls for high performance
        const [usersRes, productsRes, categoriesRes, bannersRes] = await Promise.all([
          fetch('http://localhost:5000/api/user/users').then(r => r.json()),
          fetch('http://localhost:5000/api/products/get').then(r => r.json()),
          fetch('http://localhost:5000/api/categories/get').then(r => r.json()),
          fetch('http://localhost:5000/api/banner/getBanner').then(r => r.json())
        ]);

        const usersList = extractArray(usersRes);
        const productsList = extractArray(productsRes);
        const categoriesList = extractArray(categoriesRes);
        const bannersList = extractArray(bannersRes);

        // Dynamically calculate estimated Total Revenue using all product prices
        const calculatedRevenue = productsList.reduce((acc, curr) => {
          return acc + (Number(curr.productPrice || curr.price) || 0);
        }, 0);

        setCounts({
          users: usersList.length,
          products: productsList.length,
          categories: categoriesList.length,
          banners: bannersList.length,
          totalRevenue: calculatedRevenue
        });

        // Get latest 5 items for the "Recent Activity" table
        setRecentProducts(productsList.slice(-5).reverse());
      } catch (error) {
        console.error("Error fetching dashboard statistics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back! Here is a summary of your store's performance.</p>
        </div>

        {/* Stats Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Total Users */}
          <Link to='/Users'>
            <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 transition-transform duration-200 hover:-translate-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Total Users</span>
                <span className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 19h4a1 1 0 0 0 1-1v-1a3 3 0 0 0-3-3h-2m-2.236-4a3 3 0 1 0 0-4M3 18v-1a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Zm8-10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  </svg>
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {loading ? "..." : counts?.users}
                </h3>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Live</span>
              </div>
            </div>
          </Link>

          {/* Card 2: Total Products */}
          <Link to='/Product'>
            <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 transition-transform duration-200 hover:-translate-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Total Products</span>
                <span className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8" />
                  </svg>
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {loading ? "..." : counts?.products}
                </h3>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Active</span>
              </div>
            </div>
          </Link>

          {/* Card 3: Total Categories */}
          <Link to='/Category'>
            <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100 transition-transform duration-200 hover:-translate-y-1">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-500">Categories</span>
                <span className="p-2 bg-amber-50 text-amber-600 rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
                  </svg>
                </span>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="text-2xl font-bold text-gray-900">
                  {loading ? "..." : counts?.categories}
                </h3>
                <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">Updated</span>
              </div>
            </div>
          </Link>

          {/* Card 4: Total Revenue / Banners */}
          <div className="bg-white p-6 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">Inventory Value</span>
              <span className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.658c1.171.876 3.07.876 4.242 0 1.172-.877 1.172-2.3 0-3.177C13.536 12.219 12.768 12 12 12c-.768 0-1.536-.219-2.121-.658-1.172-.877-1.172-2.3 0-3.177 1.171-.876 3.07-.876 4.242 0L15 9.5" />
                </svg>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="text-2xl font-bold text-gray-900">
                {loading ? "..." : `₹${counts.totalRevenue.toLocaleString('en-IN')}`}
              </h3>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {counts.banners} Banners
              </span>
            </div>
          </div>

        </div>

        {/* Dynamic Recent Activity Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-semibold text-gray-900">Recent Inventory Activity</h3>
            <Link to="/Users" className="text-xs text-indigo-600 font-medium hover:underline cursor-pointer">
              View All Products
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Activity / Item</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Price</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-400">
                      Loading activity...
                    </td>
                  </tr>
                ) : recentProducts.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-8 text-center text-gray-400">
                      No recent items found.
                    </td>
                  </tr>
                ) : (
                  recentProducts.map((item, idx) => (
                    <tr key={item._id || idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        Added Product: {item.productName || item.name || 'Unnamed Product'}
                      </td>
                      <td className="px-6 py-4">Product</td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        ₹{item.productPrice || item.price || 0}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;