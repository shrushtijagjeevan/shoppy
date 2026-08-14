import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000/api/banner';

const Banner = () => {
  const [banners, setBanners] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form state aligned with your API JSON structure
  const [formData, setFormData] = useState({
    BannerName: '',
    BannerImage: ''
  });

  // 1. GET Banners from API
  const fetchBanners = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/banner/getBanner`);
      const result = await response.json();


      console.log("resultsssssss",result);
      
      
      // Smart check to handle both array or { data: [...] } format
      if (Array.isArray(result.data)) {
        setBanners(result.data);
      } else if (Array.isArray(result)) {
        setBanners(result);
      } else if (result.banners) {
        setBanners(result.banners);
      } else {
        setBanners([]);
      }
    } catch (error) {
      console.error('Error fetching banners:', error);
    }
  };

  useEffect(() => {
    fetchBanners();
  }, []);

  // Handle Add Click
  const handleAddClick = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ BannerName: '', BannerImage: '' });
    setIsOpen(true);
  };

  // Handle Edit Click
  const handleEditClick = (banner) => {
    setIsEditing(true);
    setCurrentId(banner._id || banner.id);
    setFormData({
      BannerName: banner.BannerName || '',
      BannerImage: banner.BannerImage || ''
    });
    setIsOpen(true);
  };

  // 2. SAVE (Add / Update Banner)
  const handleSave = async () => {
    if (!formData.BannerName || !formData.BannerImage) {
      alert('Please fill out all fields!');
      return;
    }

    setLoading(true);
    try {
      const url = isEditing
        ? `${API_BASE_URL}/updateBanner/${currentId}`
        : `${API_BASE_URL}/add`;

      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsOpen(false);
        fetchBanners(); // Automatically refresh the table
      } else {
        alert('Failed to save banner');
      }
    } catch (error) {
      console.error('Error saving banner:', error);
      alert('Error saving banner');
    } finally {
      setLoading(false);
    }
  };

  // 3. DELETE Banner
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const response = await fetch(`${API_BASE_URL}/deleteBanner/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        fetchBanners(); // Automatically refresh the table
      } else {
        alert('Failed to delete banner');
      }
    } catch (error) {
      console.error('Error deleting banner:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Banner Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your website banners and promotional images easily.</p>
          </div>
          <button
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Banner
          </button>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Banner Image</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Banner Name</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {banners.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="px-6 py-8 text-center text-gray-400">
                      No banners found. Click "Add Banner" to create one.
                    </td>
                  </tr>
                ) : (
                  banners.map((banner) => (
                    <tr key={banner._id || banner.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        {banner.BannerImage ? (
                          <img 
                            src={banner.BannerImage} 
                            alt={banner.BannerName} 
                            className="w-24 h-12 object-cover rounded-lg border border-gray-200"
                          />
                        ) : (
                          <span className="text-xs text-gray-400">No Image</span>
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {banner.BannerName}
                      </td>
                      <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
                        <button 
                          onClick={() => handleEditClick(banner)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(banner._id || banner.id, banner.BannerName)}
                          className="text-rose-600 hover:text-rose-900 font-medium transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modern Modal / Drawer UI */}
        {isOpen && (
          <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-xs flex justify-center items-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-gray-100 transform transition-all">
              
              {/* Modal Header */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                <h3 className="text-lg font-semibold text-gray-900">
                  {isEditing ? 'Edit Banner' : 'Add New Banner'}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1 rounded-lg transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Body / Form */}
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Banner Name</label>
                  <input
                    type="text"
                    value={formData.BannerName}
                    onChange={(e) => setFormData({ ...formData, BannerName: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. Best Product Banner"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="url"
                    value={formData.BannerImage}
                    onChange={(e) => setFormData({ ...formData, BannerImage: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="https://example.com/banner.jpg"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 px-6 py-4 bg-gray-50/50 border-t border-gray-100">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all cursor-pointer disabled:opacity-50"
                >
                  {loading ? 'Saving...' : isEditing ? 'Update Banner' : 'Save Banner'}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Banner;