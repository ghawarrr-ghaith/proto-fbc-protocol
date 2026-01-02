import React, { useState } from 'react';
import { User, Product, Order } from '../types';
import OrderDetailsModal from '../components/OrderDetailsModal';

interface ProfilePageProps {
    user: User;
    wishlist: Product[];
    onLogout: () => void;
    onNavigateToProduct: (product: Product) => void;
    onRemoveFromWishlist: (product: Product) => void;
    onMoveToCart: (product: Product) => void;
    theme: string;
    toggleTheme: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, wishlist, onLogout, onNavigateToProduct, onRemoveFromWishlist, onMoveToCart, theme, toggleTheme }) => {
    const [activeTab, setActiveTab] = useState('OVERVIEW');
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [settings, setSettings] = useState({
        emailNotifs: true,
        terminalPing: true,
        reducedMotion: false,
        audioFeedback: true,
        dataRetention: false,
    });

    const [addresses, setAddresses] = useState([
        { id: 'LOC-A1', type: 'PRIMARY', street: 'Sector 7G, Containment Wing', city: 'New York', zip: '10001', country: 'USA' },
        { id: 'LOC-B2', type: 'SECONDARY', street: 'P.O. Box 42, The Oldest House', city: 'Unknown', zip: '00000', country: 'Classified' }
    ]);

    const toggleSetting = (key: keyof typeof settings) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));

    // Mock history with richer data
    const history: Order[] = [
        {
            id: 'REQ-8842',
            date: '2023-10-12',
            items: ['SYS-001'],
            status: 'DELIVERED',
            total: 3499,
            shipping: addresses[0]
        },
        {
            id: 'REQ-9910',
            date: '2023-11-05',
            items: ['RAM-001', 'STR-002'],
            status: 'PROCESSING',
            total: 618,
            shipping: addresses[0]
        },
        {
            id: 'REQ-9945',
            date: '2023-11-20',
            items: ['CAS-001'],
            status: 'CLASSIFIED',
            total: 359,
            shipping: addresses[1]
        }
    ];

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'DELIVERED': return { color: '#00ff9d', border: '1px solid #00ff9d' };
            case 'PROCESSING': return { color: '#ffb700', border: '1px solid #ffb700' };
            case 'CLASSIFIED': return { color: 'var(--accent)', border: '1px solid var(--accent)' };
            default: return {};
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem', animation: 'fadeIn 0.5s ease' }}>
            <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

            <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '3rem', borderBottom: '2px solid var(--accent)', paddingBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '0.5rem' }}>PERSONNEL FILE: {user.name}</h1>
                    <div style={{ fontFamily: 'Roboto Mono', color: 'var(--text-secondary)' }}>
                        CLEARANCE VERIFIED // SESSION ACTIVE
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <button
                        className={`bureau-btn ${activeTab === 'OVERVIEW' ? 'active' : ''}`}
                        onClick={() => setActiveTab('OVERVIEW')}
                        style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                        OVERVIEW
                    </button>
                    <button
                        className={`bureau-btn ${activeTab === 'SETTINGS' ? 'active' : ''}`}
                        onClick={() => setActiveTab('SETTINGS')}
                        style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                    >
                        SETTINGS
                    </button>
                    <button className="bureau-btn" onClick={onLogout} style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}>
                        LOGOUT
                    </button>
                </div>
            </div>

            {activeTab === 'OVERVIEW' ? (
                <>
                    {/* Identity Card */}
                    <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', padding: '2rem', marginBottom: '3rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>IDENTITY MATRIX</h3>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>AGENT ID:</span>
                                    <span style={{ fontFamily: 'Roboto Mono', fontWeight: 'bold' }}>{user.id}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>CLEARANCE:</span>
                                    <span style={{ fontFamily: 'Roboto Mono', color: 'var(--accent)' }}>LEVEL 5 (RESTRICTED)</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>DEPARTMENT:</span>
                                    <span style={{ fontFamily: 'Roboto Mono' }}>PARAPSYCHOLOGY</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>ASSIGNMENT:</span>
                                    <span style={{ fontFamily: 'Roboto Mono' }}>PANOPTICON</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>TENURE:</span>
                                    <span style={{ fontFamily: 'Roboto Mono' }}>4 YEARS</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>STATUS:</span>
                                    <span style={{ fontFamily: 'Roboto Mono', color: '#00ff9d' }}>ACTIVE DUTY</span>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', borderLeft: '1px solid var(--border)' }}>
                            <div style={{ width: '100px', height: '100px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem', color: 'white', marginBottom: '1rem', fontFamily: 'Oswald' }}>
                                {user.name.charAt(0)}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>BIOMETRIC SCAN CONFIRMED</div>
                        </div>
                    </div>

                    {/* Tracked Assets (Wishlist) */}
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>TRACKED ASSETS ({wishlist.length})</h3>
                    {wishlist.length === 0 ? (
                        <div style={{ padding: '2rem', border: '1px dashed var(--border)', textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '3rem' }}>
                            NO ASSETS CURRENTLY TRACKED.
                        </div>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                            {wishlist.map(item => (
                                <div key={item.id} style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', padding: '1.5rem' }}>
                                    <div style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{item.name}</div>
                                    <div style={{ color: 'var(--accent)', marginBottom: '1rem' }}>${item.price}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <button
                                            className="bureau-btn"
                                            style={{ fontSize: '0.7rem', padding: '0.4rem' }}
                                            onClick={() => onMoveToCart(item)}
                                        >
                                            AUTHORIZE REQUISITION
                                        </button>
                                        <button
                                            style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '0.7rem', textDecoration: 'underline', cursor: 'pointer', textAlign: 'left', padding: 0 }}
                                            onClick={() => onRemoveFromWishlist(item)}
                                        >
                                            REMOVE FROM TRACKING
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Requisition History */}
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>REQUISITION HISTORY</h3>
                    <div className="compare-table-container">
                        <table className="compare-table">
                            <thead>
                                <tr>
                                    <th>REQ ID</th>
                                    <th>DATE</th>
                                    <th>ITEMS</th>
                                    <th>STATUS</th>
                                    <th>TOTAL</th>
                                    <th>DETAILS</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map(req => (
                                    <tr key={req.id} className="clickable" onClick={() => setSelectedOrder(req)}>
                                        <td style={{ fontFamily: 'Roboto Mono' }}>{req.id}</td>
                                        <td>{req.date}</td>
                                        <td>{req.items.length} ITEM(S)</td>
                                        <td>
                                            <span style={{ ...getStatusStyle(req.status), padding: '2px 6px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                {req.status}
                                            </span>
                                        </td>
                                        <td>${req.total}</td>
                                        <td>
                                            <button className="bureau-btn" style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem' }}>
                                                VIEW MANIFEST
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            ) : (
                <div style={{ animation: 'fadeIn 0.3s ease' }}>
                    {/* Settings Tab */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {/* Addresses Section */}
                        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', padding: '2rem', gridColumn: '1 / -1' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                                <h3 style={{ color: 'var(--accent)' }}>DESIGNATED DROP ZONES</h3>
                                <button className="bureau-btn" style={{ fontSize: '0.8rem', padding: '0.5rem 1rem' }}>+ ADD ZONE</button>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                                {addresses.map(addr => (
                                    <div key={addr.id} className="address-card">
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                            <span className="address-tag" style={{ color: addr.type === 'PRIMARY' ? 'var(--accent)' : 'var(--text-secondary)', borderColor: addr.type === 'PRIMARY' ? 'var(--accent)' : 'var(--text-secondary)' }}>
                                                {addr.type}
                                            </span>
                                            <span style={{ fontFamily: 'Roboto Mono', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{addr.id}</span>
                                        </div>
                                        <div style={{ fontFamily: 'Roboto Mono', lineHeight: '1.6', marginBottom: '1rem' }}>
                                            {addr.street}<br />
                                            {addr.city}, {addr.zip}<br />
                                            {addr.country}
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}>EDIT</button>
                                            <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem', padding: 0 }}>REMOVE</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Interface Settings */}
                        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', padding: '2rem' }}>
                            <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', color: 'var(--accent)' }}>INTERFACE CONFIGURATION</h3>

                            <div className="bureau-toggle-container">
                                <span className="bureau-toggle-label">VISUAL THEME: {theme === 'dark' ? 'CONTAINMENT' : 'CLINICAL'}</span>
                                <button
                                    className="bureau-btn"
                                    style={{ padding: '0.2rem 1rem', fontSize: '0.8rem' }}
                                    onClick={toggleTheme}
                                >
                                    SWITCH
                                </button>
                            </div>
                            {/* ... other settings ... */}
                        </div>
                        {/* ... other settings containers ... */}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
