import React, { useEffect, useState } from 'react'

const Products = () => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let mounted = true
        setLoading(true)
        fetch('/api/products')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch products')
                return res.json()
            })
            .then((data) => {
                if (mounted) setProducts(data)
            })
            .catch((err) => {
                console.error(err)
                if (mounted) setError(err.message)
            })
            .finally(() => mounted && setLoading(false))

        return () => { mounted = false }
    }, [])

    return (
        <div className="products-page">
            <div style={{ padding: 24, maxWidth: 1000, margin: '0 auto' }}>
                <h2>Products</h2>

                {loading && <p>Loading products…</p>}
                {error && (
                    <div style={{ color: 'red' }}>
                        <p>Error loading products: {error}</p>
                        <p>You can still add products via the API.</p>
                    </div>
                )}

                {!loading && !error && products.length === 0 && (
                    <div style={{ textAlign: 'center' }}>
                        <p>Currently there are no products to display.</p>
                        <p>Check back later or contact us for special orders.</p>
                    </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, marginTop: 16 }}>
                    {products.map((p, idx) => (
                        <div key={p._id || idx} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 12 }}>
                            <div style={{ height: 120, background: '#f3f4f6', borderRadius: 6, marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span style={{ color: '#6b7280' }}>Image</span>
                            </div>
                            <h4 style={{ margin: '6px 0' }}>{p.name}</h4>
                            <p style={{ margin: '6px 0', color: '#6b7280' }}>{p.description}</p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                                <strong>₹{p.price ?? '—'}</strong>
                                <button
                                    onClick={() => alert('Added to cart (demo)')}
                                    style={{ background: '#111827', color: '#fff', padding: '6px 10px', border: 'none', borderRadius: 6 }}
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Products
