// Sidebar.jsx
import React, { useState } from 'react';
import { Home, ShoppingCart, Users, Package, FileText, Settings, LogOut, Menu } from 'react-feather';

const navItems = [
    { icon: Home, text: 'Dashboard', isActive: true },
    { icon: ShoppingCart, text: 'Products', isActive: false },
    { icon: Users, text: 'Sellers', isActive: false },
    { icon: Package, text: 'Orders', isActive: false },
    { icon: FileText, text: 'Reports', isActive: false },
    { icon: Settings, text: 'Settings', isActive: false },
];

const Sidebar = () => {
    const [isExpanded, setIsExpanded] = useState(true);

    const toggleSidebar = () => {
        setIsExpanded(!isExpanded);
    };

    const sidebarClass = isExpanded ? 'sidebar-expanded ml-0' : 'sidebar-collapsed';
    const textClass = isExpanded ? 'inline' : 'hidden';
    const mainContentMargin = isExpanded ? 'ml-64' : 'ml-20'; // Adjusted for better responsiveness

    return (
        <>
            {/* Sidebar */}
            <div className={`sidebar fixed h-screen overflow-y-auto bg-primary text-accent ${sidebarClass} z-10`}>
                <div className="sticky top-0 flex items-center justify-between p-4 border-b border-secondary bg-primary">
                    <h1 className={`text-xl font-bold ${textClass}`}>Furniture Hub</h1>
                    <button onClick={toggleSidebar} className="text-accent hover:text-secondary transition-colors">
                        <Menu size={24} />
                    </button>
                </div>
                <nav className="mt-4">
                    {navItems.map((item, index) => (
                        <a key={index} href="#" className="flex items-center p-3 hover:bg-secondary rounded-lg mx-2 transition-colors duration-200 group">
                            <div className="w-8 flex justify-center">
                                <item.icon className="flex-shrink-0 transition-transform group-hover:scale-110" size={20} />
                            </div>
                            <span className={`whitespace-nowrap ${textClass} ml-2 font-medium`}>{item.text}</span>
                        </a>
                    ))}
                </nav>
                <div className="absolute bottom-0 w-full p-4 border-t border-secondary">
                    <button className="flex items-center p-2 w-full bg-accent text-primary rounded-lg hover:bg-secondary transition-colors duration-200">
                        <LogOut className="mr-3 flex-shrink-0" size={20} />
                        <span className={`whitespace-nowrap ${textClass}`}>Logout</span>
                    </button>
                </div>
            </div>
            {/* Return the dynamic margin class for the main content to be used in App.jsx */}
            <input type="hidden" id="main-content-margin" value={mainContentMargin} /> 
        </>
    );
};

export default Sidebar;