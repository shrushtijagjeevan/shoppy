import React, { useState, useEffect } from 'react';

const PRODUCT_API_URL = 'http://localhost:5000/api/products';
const CATEGORY_API_URL = 'http://localhost:5000/api/categories';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // State for dropdown categories
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Form state aligned with your API JSON payload
  const [formData, setFormData] = useState({
    productName: '',
    productImage: '',
    productDescription: '',
    productPrice: '',
    CategoriesId: ''
  });

  // 1. GET Products from API
  const fetchProducts = async () => {
    try {
      const response = await fetch(`${PRODUCT_API_URL}/get`);
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  // 2. GET Categories for Dropdown
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${CATEGORY_API_URL}/get`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const data = await response.json();
      setCategories(Array.isArray(data) ? data : data.categories || []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories(); // Page load hote hi category fetch hongi
  }, []);

  // Handle Add Click
  const handleAddClick = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({
      productName: '',
      productImage: '',
      productDescription: '',
      productPrice: '',
      CategoriesId: ''
    });
    setIsOpen(true);
  };

  // Handle Edit Click
  const handleEditClick = (product) => {
    setIsEditing(true);
    setCurrentId(product._id || product.id);
    setFormData({
      productName: product.productName || '',
      productImage: product.productImage || '',
      productDescription: product.productDescription || '',
      productPrice: product.productPrice || '',
      CategoriesId: product.CategoriesId || product.category?._id || ''
    });
    setIsOpen(true);
  };

  // 3. SAVE (Add / Update Product)
  const handleSave = async () => {
    if (!formData.CategoriesId) {
      alert('Please select a category!');
      return;
    }

    setLoading(true);
    try {
      const url = isEditing
        ? `${PRODUCT_API_URL}/update/${currentId}`
        : `${PRODUCT_API_URL}/add`;

      const method = isEditing ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          productPrice: Number(formData.productPrice)
        })
      });

      if (response.ok) {
        setIsOpen(false);
        fetchProducts(); // Refresh Table Data
      } else {
        alert('Failed to save product');
      }
    } catch (error) {
      console.error('Error saving product:', error);
      alert('Error saving product');
    } finally {
      setLoading(false);
    }
  };

  // 4. DELETE Product
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const response = await fetch(`${PRODUCT_API_URL}/delete/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        fetchProducts(); // Refresh Table Data
      } else {
        alert('Failed to delete product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  // Helper function: ID se Category ka naam dhundne ke liye
  const getCategoryName = (catId) => {
    const found = categories.find((cat) => (cat._id || cat.id) === catId);
    return found ? (found.categoryName || found.name || found.title) : catId;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Product Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your products, descriptions, categories, and pricing easily.</p>
          </div>
          <button
            onClick={handleAddClick}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm transition-all duration-200 hover:shadow-md active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add Product
          </button>
        </div>

        {/* Table Card */}
        <div className="bg-white shadow-xl shadow-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-600">
              <thead className="bg-gray-50/75 text-gray-700 uppercase text-xs tracking-wider border-b border-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Image</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Product Name</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Description</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Category</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Price</th>
                  <th scope="col" className="px-6 py-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                      No products found. Click "Add Product" to create one.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => (
                    <tr key={product._id || product.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        {product.productImage ? (
                          <img
                            src={product.productImage}
                            alt={product.productName}
                            className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                          />
                        ) : (
                          <span className="text-xs text-gray-400">No Image</span>
                        )}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                        {product.productName}
                      </td>
                      <td className="px-6 py-4 max-w-xs truncate text-gray-500">
                        {product.productDescription}
                      </td>
                      {/* Table cell for Category */}
                      <td className="px-6 py-4 font-medium text-gray-700">
                        {typeof product.CategoriesId === 'object' && product.CategoriesId !== null
                          ? product.CategoriesId.CategoriesName  // Agar backend ne poora object bheja hai
                          : getCategoryName(product.CategoriesId) // Agar backend ne sirf ID bheji hai
                        }
                      </td>
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        ₹{product.productPrice}
                      </td>
                      <td className="px-6 py-4 text-right space-x-3 whitespace-nowrap">
                        <button
                          onClick={() => handleEditClick(product)}
                          className="text-indigo-600 hover:text-indigo-900 font-medium transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product._id || product.id, product.productName)}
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
                  {isEditing ? 'Edit Product' : 'Add New Product'}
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
              <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">

  {/* --- DYNAMIC CATEGORY DROPDOWN --- */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Select Category
                  </label>
                  <select
                    value={formData.CategoriesId}
                    onChange={(e) => setFormData({ ...formData, CategoriesId: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                  >
                    <option value="">-- Choose Category --</option>
                    {categories.map((cat) => {
                      const id = cat._id || cat.id;
                      // Supports standard MongoDB field names like categoryName, name or title
                      const name = cat.CategoriesName;
                      return (
                        <option key={id} value={id}>
                          {name}
                        </option>
                      );
                    })}
                  </select>
                </div>


                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Product Name</label>
                  <input
                    type="text"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="e.g. iPhone 17"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="url"
                    value={formData.productImage}
                    onChange={(e) => setFormData({ ...formData, productImage: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="https://example.com/image.webp"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Description</label>
                  <textarea
                    rows="3"
                    value={formData.productDescription}
                    onChange={(e) => setFormData({ ...formData, productDescription: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="Product specs and details..."
                  />
                </div>

              

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">Price (₹)</label>
                  <input
                    type="number"
                    value={formData.productPrice}
                    onChange={(e) => setFormData({ ...formData, productPrice: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-600 transition-all"
                    placeholder="82900"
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
                  {loading ? 'Saving...' : isEditing ? 'Update Product' : 'Save Product'}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Product;