import React from 'react';
import { Eye } from 'react-feather';
import { Link } from 'react-router-dom';

const TopSellers = ({ sellers = [], onDeleteSeller }) => {
    const existingSellers = [
        {
            name: 'Modern Sofa Set',
            seller: 'Furniture Plus',
            revenue: '$12,450',
            items: 45
        },
        {
            name: 'Dining Table Set',
            seller: 'Home Essentials',
            revenue: '$9,870',
            items: 32
        },
        {
            name: 'Queen Size Bed',
            seller: 'Sleep Well Co.',
            revenue: '$8,340',
            items: 28
        },
        {
            name: 'Office Chair',
            seller: 'Work Comfort',
            revenue: '$6,720',
            items: 56
        }
    ];

    return (
        <div className="bg-white rounded-lg shadow-sm p-4 md:p-6 grid-item">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-semibold">Top Sellers</h2>
                </div>
                <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</a>
            </div>
            
            {/* New Sellers Section */}
            {sellers.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">New Sellers</h3>
                    <div className="space-y-4">
                        {sellers.map((seller) => (
                            <div key={seller.id} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100">
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                        <span className="text-blue-600 font-semibold">
                                            {seller.sellerName?.charAt(0) || 'S'}
                                        </span>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-800">{seller.sellerName}</h3>
                                        <p className="text-sm text-gray-500">{seller.emailId}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    {seller.companyName && (
                                        <div className="text-right hidden sm:block">
                                            <p className="text-sm text-gray-600">{seller.companyName}</p>
                                        </div>
                                    )}
                                    <Link 
                                        to={`/seller/${seller.id}`}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                    >
                                        <Eye size={18} className="text-gray-600 hover:text-gray-800" />
                                    </Link>
                                    {onDeleteSeller && (
                                        <button
                                            onClick={() => {
                                                if (window.confirm(`Delete seller ${seller.sellerName}? This cannot be undone.`)) {
                                                    onDeleteSeller(seller.id);
                                                }
                                            }}
                                            className="p-2 hover:bg-red-50 rounded-full transition-colors text-red-600"
                                            title="Delete seller"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Existing Top Sellers Section */}
            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Top Performing Sellers</h3>
                {existingSellers.map((item, index) => (
                    <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100 gap-3">
                        <div className="flex-grow min-w-0">
                            <h3 className="font-semibold text-gray-800 truncate">{item.name}</h3>
                            <p className="text-sm text-gray-600 mt-1">{item.seller}</p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4">
                            <div className="text-right">
                                <p className="font-bold text-green-600">{item.revenue}</p>
                                <p className="text-sm text-gray-600 mt-1">{item.items} items</p>
                            </div>
                            <Link 
                                to={`/seller/${index + 1}`}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <Eye size={18} className="text-gray-600 hover:text-gray-800" />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopSellers;