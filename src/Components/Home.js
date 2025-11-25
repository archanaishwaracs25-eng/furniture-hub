// /home/ip/Documents/furni/src/Components/Home.js
import React, { useState } from 'react'
// Navbar is rendered globally in App.js; remove per-page Navbar import
import { Link } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'

const Home = () => {
        const [query, setQuery] = useState('')

        const handleSearch = (e) => {
                e && e.preventDefault()
               
                console.log('Searching for:', query)
        }

        return (
                <div className="home-container">

                      
                        <form
                                className="top-search-bar"
                                onSubmit={handleSearch}
                                style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        padding: '12px 24px',
                                }}
                        >
                                <div
                                        style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '8px',
                                                width: '100%',
                                                maxWidth: 800,
                                                background: '#fff',
                                                borderRadius: 8,
                                                padding: '6px 10px',
                                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                        }}
                                >
                                        <FiSearch size={18} />
                                        <input
                                                type="text"
                                                value={query}
                                                onChange={(e) => setQuery(e.target.value)}
                                                placeholder="Search furniture, styles, brands..."
                                                style={{
                                                        flex: 1,
                                                        border: 'none',
                                                        outline: 'none',
                                                        fontSize: 16,
                                                        background: 'transparent',
                                                }}
                                        />
                                        <button
                                                type="submit"
                                                style={{
                                                        background: '#111827',
                                                        color: '#fff',
                                                        border: 'none',
                                                        padding: '8px 12px',
                                                        borderRadius: 6,
                                                        cursor: 'pointer',
                                                }}
                                        >
                                                Search
                                        </button>
                                </div>
                        </form>

                        <div
                                className="home-banner-container"
                                style={{ display: 'flex', alignItems: 'center', padding: '24px' }}
                        >
                                <div className="home-banner-image-container" style={{ flex: 1 }}>
                                        <img
                                                src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
                                                alt=""
                                                style={{ width: '100%', borderRadius: '12px' }}
                                        />
                                </div>

                                <div
                                        className="home-banner-content-container"
                                        style={{ marginLeft: '24px', flex: 1 }}
                                >
                                        <br />
                                        <h1>Furniture That Fits Your Style</h1>
                                        <p>
                                                Discover the perfect blend of comfort and style with our exclusive
                                                furniture collection. Transform your space today!
                                        </p>
                                                                                <Link to="/products" style={{ textDecoration: 'none' }}>
                                                                                        <button className="primary-button">Shop Now</button>
                                                                                </Link>
                                </div>
                        </div>
                </div>
        )
}

export default Home
