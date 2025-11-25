import React from 'react';
import { Link } from 'react-router-dom';

import { BsCart2 } from 'react-icons/bs';   
import { HiOutlineBars3 } from 'react-icons/hi2';
import {
    Box,
    Drawer,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { useState } from 'react';
import Profile from './Profile';

const Navbar = () => {

    const [openMenu, setOpenMenu] = useState(false);
    // Normalize login check to a boolean
    const isLoggedIn = !!localStorage.getItem('authToken');
    const userType = localStorage.getItem('userType') || 'buyer';
    
    const menuOptions = [
        {
            text: "Home",
            icon: <HomeIcon />,
            path: "/",
        },
        {
            text: "About",
            icon: <InfoIcon />,
            path: "/about",
        },
        {
            text: "Contact",
            icon: <ContactMailIcon />,
            path: "/contact",
        },
        {
            text: "Products",
            icon: <StorefrontIcon />,
            path: "/products",
        }
    ];  
  return (
    <nav> 
        <div className = "nav-logo-container">
  
        </div>
        <div className="navbar-links-container">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/products">Products</Link>
        </div>
            <div className="navbar-cart-container">
            {/* Show Order Now button only for buyers */}
            {userType === 'buyer' && (
              <>
                <BsCart2 className="navbar-cart-icon"/>
                <Link to="/products" style={{ marginLeft: '8px', textDecoration: 'none' }}>
                    <button className="primary-button">Order Now</button>
                </Link>
              </>
            )}
            
            {/* Show Profile dropdown when logged in, otherwise show Sign In link */}
            {isLoggedIn ? (
                <Profile />
            ) : (
                <Link to="/auth" style={{ marginLeft: 12, textDecoration: 'none' }}>
                    <button className="secondary-button">Sign In</button>
                </Link>
            )}
        </div>
        <div className="navbar-menu-container">
            <HiOutlineBars3 onClick={() => setOpenMenu(true)}/>
            
                </div>
                <Drawer open={openMenu} onClose={() => setOpenMenu(false)} anchor='right'>
                    <Box
                        sx={{ width: 250 }}
                        role="presentation"
                        onClick={() => setOpenMenu(false)}
                        onKeyDown={() => setOpenMenu(false)}
                    >
                        {menuOptions.map((item) => (
                            <ListItem key={item.text} disablePadding>
                                <ListItemButton component={Link} to={item.path}>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                        </Box>
                </Drawer>
    </nav>
  );
};
  


export default Navbar;
