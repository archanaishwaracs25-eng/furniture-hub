// StatsCard.jsx
import React from 'react';

// Props: title, value, change, icon: React Feather Icon Component
const StatsCard = ({ title, value, change, icon: Icon }) => {
    const changeColor = change.startsWith('↑') ? 'text-green-500' : 'text-red-500';

    return (
        <div className="bg-white p-6 rounded-lg shadow grid-item transition-all duration-300">
            <div className="flex justify-between">
                <div>
                    <p className="text-secondary">{title}</p>
                    <h3 className="text-2xl font-bold text-primary">{value}</h3>
                    <p className={`${changeColor} text-sm mt-1`}>{change}</p>
                </div>
                <div className="bg-primary bg-opacity-10 p-3 rounded-full flex-shrink-0">
                    <Icon className="text-primary" size={20} />
                </div>
            </div>
        </div>
    );
};

export default StatsCard;