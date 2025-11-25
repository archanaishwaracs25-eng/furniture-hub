import React, { useState } from 'react';
import { ArrowLeft } from 'react-feather';
import SellerProducts from './SellerProducts';
import { amanProducts } from '../data/productData';

const INITIAL_FORM_DATA = {
    sellerName: 'Aman',
    mobileNumber: '9876543210',
    emailId: 'aman@furniturehub.com',
    address: '123 Furniture Street, Delhi, India',
    companyName: 'Aman\'s Furniture Gallery',
    registrationDate: '',
    productCategories: 'Sofas, Tables, Chairs, Beds',
    businessLicense: 'FH2025DEL123',
    bankDetails: 'XXXX-XXXX-XXXX-1234',
    taxId: 'GSTIN1234567890'
};

const AddSeller = ({ onAddSeller, onCancel }) => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [products, setProducts] = useState(amanProducts);
  const [lastAddedSeller, setLastAddedSeller] = useState(null);
  const [recentAdded, setRecentAdded] = useState(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
    return stored ? JSON.parse(stored).slice(-5).reverse() : [];
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.sellerName.trim()) {
      newErrors.sellerName = 'Seller name is required';
    }
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    }
    if (!formData.emailId.trim()) {
      newErrors.emailId = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.emailId)) {
      newErrors.emailId = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const newSeller = {
        ...formData,
        registrationDate: new Date().toISOString(),
      };
      onAddSeller(newSeller, products);
      // After App persists the seller (App assigns id), read back the stored sellers to find the created record with id
      const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
      const storedArr = stored ? JSON.parse(stored) : [];
      // try matching by email (should be unique)
      const persisted = storedArr.find(s => s.emailId === newSeller.emailId) || storedArr.find(s => s.sellerName === newSeller.sellerName) || null;
      const entry = persisted || newSeller;
      // Update local UI state: remember last added and recent list
      setLastAddedSeller(entry);
      setRecentAdded(prev => [entry, ...prev.filter(r => r.emailId !== entry.emailId)].slice(0, 5));
      // Keep the form prefilled with the last added seller's details so user can add another similar seller
      setFormData(entry);
    }
  };

  

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto my-8">
      <div className="flex items-center mb-6">
        <button 
          onClick={onCancel}
          className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-2xl font-semibold text-gray-800">Add New Seller</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Seller Name *
            </label>
            <input
              type="text"
              name="sellerName"
              value={formData.sellerName}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.sellerName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter seller name"
            />
            {errors.sellerName && (
              <p className="mt-1 text-sm text-red-500">{errors.sellerName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number *
            </label>
            <input
              type="tel"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.mobileNumber ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter mobile number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email ID *
            </label>
            <input
              type="email"
              name="emailId"
              value={formData.emailId}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                errors.emailId ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter email address"
            />
            {errors.emailId && (
              <p className="mt-1 text-sm text-red-500">{errors.emailId}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter company name"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter complete address"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Categories
            </label>
            <input
              type="text"
              name="productCategories"
              value={formData.productCategories}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Chairs, Tables, Sofas"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Business License Number
            </label>
            <input
              type="text"
              name="businessLicense"
              value={formData.businessLicense}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter business license number"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tax ID
            </label>
            <input
              type="text"
              name="taxId"
              value={formData.taxId}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter tax ID"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bank Details
            </label>
            <input
              type="text"
              name="bankDetails"
              value={formData.bankDetails}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter bank account details"
            />
          </div>
        </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={onCancel}
                className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Seller
              </button>
            </div>
          </form>

          {/* Confirmation & recently added sellers */}
          {lastAddedSeller && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
              <h3 className="font-semibold">Last added seller</h3>
              <p className="text-sm text-gray-700">{lastAddedSeller.sellerName} was added successfully.</p>
            </div>
          )}

          {recentAdded.length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Recently Added Sellers</h3>
              <div className="space-y-3">
                {recentAdded.map((s, idx) => (
                  <div key={idx} className="p-3 border rounded bg-white">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">{s.sellerName}</div>
                        <div className="text-sm text-gray-500">{s.emailId} • {s.mobileNumber}</div>
                      </div>
                      <div className="text-sm text-gray-500">ID: {s.id || '—'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Products Section */}
          <div className="mt-8 border-t pt-8">
            <SellerProducts
              sellerName={formData.sellerName}
              products={products}
              onAddProduct={(newProduct) => {
                setProducts([...products, newProduct]);
              }}
            />
          </div>
        </div>
      );
    };
    
    export default AddSeller;