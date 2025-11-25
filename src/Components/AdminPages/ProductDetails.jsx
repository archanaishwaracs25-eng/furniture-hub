import React from 'react';
import { useParams } from 'react-router-dom';
import { BarChart2, Users, ShoppingBag, DollarSign, Star, Package } from 'react-feather';
import { amanProducts } from '../data/productData';

// We'll look up the product by id from localStorage (sellers) first, then fall back to amanProducts.

const ProductDetails = () => {
  const { productId } = useParams();

  // find product in stored sellers
  const stored = typeof window !== 'undefined' ? localStorage.getItem('sellers') : null;
  const storedSellers = stored ? JSON.parse(stored) : [];
  const sellerProducts = storedSellers.flatMap(s => s.products || []);
  const prodFromSellers = sellerProducts.find(p => String(p.id) === String(productId));
  const prodFromAman = amanProducts.find(p => String(p.id) === String(productId));

  const source = prodFromSellers || prodFromAman || null;

  // normalize into a productDetails-like object
  const productDetails = source ? {
    id: source.id,
    name: source.name || 'Product',
    price: `$${(parseFloat(source.price) || 0).toFixed(2)}`,
    description: source.description || 'No description available.',
    image: source.image || source.imageUrl || '/images/img1.svg',
    stats: {
      totalSales: source.sales || 0,
      totalRevenue: source.stats?.revenue || ( (source.sales || 0) * (parseFloat(source.price) || 0) ).toString(),
      averageRating: source.rating || source.stats?.averageRating || 0,
      totalCustomers: source.stats?.totalCustomers || Math.floor((source.sales || 0) * 0.8),
      inStock: source.stock || source.stockQuantity || 0,
      returnRate: source.stats?.returnRate || '0%'
    },
    salesHistory: source.salesHistory || [],
    recentCustomers: source.recentCustomers || []
  } : null;

  const StatCard = ({ icon: Icon, title, value, colorClass }) => (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <div className={`flex items-center gap-3 ${colorClass}`}>
        <Icon size={24} />
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-xl font-semibold">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Product Header */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            src={productDetails.image}
            alt={productDetails.name}
            className="w-full md:w-1/3 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-4">{productDetails.name}</h1>
            <p className="text-gray-600 mb-4">{productDetails.description}</p>
            <div className="text-2xl font-bold text-primary mb-4">
              {productDetails.price}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-opacity-90">
                Edit Product
              </button>
              <button className="border border-primary text-primary px-6 py-2 rounded-lg hover:bg-primary hover:text-white">
                Delete Product
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard
          icon={ShoppingBag}
          title="Total Sales"
          value={productDetails.stats.totalSales}
          colorClass="text-blue-600"
        />
        <StatCard
          icon={DollarSign}
          title="Total Revenue"
          value={productDetails.stats.totalRevenue}
          colorClass="text-green-600"
        />
        <StatCard
          icon={Users}
          title="Total Customers"
          value={productDetails.stats.totalCustomers}
          colorClass="text-purple-600"
        />
        <StatCard
          icon={Star}
          title="Average Rating"
          value={productDetails.stats.averageRating}
          colorClass="text-yellow-600"
        />
        <StatCard
          icon={Package}
          title="In Stock"
          value={productDetails.stats.inStock}
          colorClass="text-indigo-600"
        />
        <StatCard
          icon={BarChart2}
          title="Return Rate"
          value={productDetails.stats.returnRate}
          colorClass="text-red-600"
        />
      </div>

      {/* Recent Customers Table */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Customers</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b">
                <th className="pb-3">Customer</th>
                <th className="pb-3">Date</th>
                <th className="pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {productDetails.recentCustomers.map((customer) => (
                <tr key={customer.id} className="border-b">
                  <td className="py-3">{customer.name}</td>
                  <td className="py-3">{customer.date}</td>
                  <td className="py-3">{customer.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;