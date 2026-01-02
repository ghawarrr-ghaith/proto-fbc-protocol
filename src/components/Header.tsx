import React from 'react';
import ThemeToggle from './ThemeToggle';
import { User } from '../types';

interface HeaderProps {
    user: User | null;
    theme: string;
    toggleTheme: () => void;
    navigateToCatalog: () => void;
    navigateToCategories: () => void;
    navigateToProfile: () => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    wishlistCount: number;
    setWishlistOpen: (isOpen: boolean) => void;
    cartCount: number;
    setCartOpen: (isOpen: boolean) => void;
    setAuthMode: (mode: 'LOGIN' | 'SIGNUP' | null) => void;
}

const Header: React.FC<HeaderProps> = ({
    user,
    theme,
    toggleTheme,
    navigateToCatalog,
    navigateToCategories,
    navigateToProfile,
    searchQuery,
    setSearchQuery,
    wishlistCount,
    setWishlistOpen,
    cartCount,
    setCartOpen,
    setAuthMode
}) => {
    return (
        <div className="header-wrapper">
            <div className="system-status-bar">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span className="status-indicator"></span>
                    <span>SYSTEM STATUS: OPERATIONAL</span>
                </div>
                <div>
                    <span>SECURE CONNECTION: {user ? 'VERIFIED' : 'GUEST'}</span>
                    <span style={{ margin: '0 1rem' }}>|</span>
                    <span>{new Date().toLocaleTimeString()}</span>
                </div>
            </div>

            <nav className="nav-bar" aria-label="Main Navigation">
                {/* Identity Zone */}
                <div className="nav-identity" onClick={navigateToCatalog}>
                    <div className="brand-title">CENTRAL PROCESSING</div>
                    <div className="brand-subtitle">FEDERAL BUREAU OF COMPUTING</div>
                </div>

                {/* Command Zone */}
                <div className="nav-command">
                    <div className="command-input-wrapper">
                        <span className="command-prompt" aria-hidden="true">&gt;</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="QUERY DATABASE..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            aria-label="Search products"
                        />
                    </div>
                </div>

                {/* Operations Zone */}
                <div className="nav-operations">
                    <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

                    <button onClick={navigateToCategories} className="nav-op-btn">
                        SECTIONS
                    </button>

                    <button
                        onClick={() => setWishlistOpen(true)}
                        className={`nav-op-btn ${wishlistCount > 0 ? 'active' : ''}`}
                    >
                        TRACKING [{wishlistCount}]
                    </button>

                    <button
                        onClick={() => setCartOpen(true)}
                        className={`nav-op-btn ${cartCount > 0 ? 'active' : ''}`}
                    >
                        REQUISITION [{cartCount}]
                    </button>

                    {/* User Badge */}
                    <div className="user-badge" onClick={user ? navigateToProfile : () => setAuthMode('LOGIN')}>
                        {user ? (
                            <>
                                <div style={{ fontFamily: 'Oswald', color: 'var(--accent)', fontSize: '0.9rem' }}>AGENT {user.name}</div>
                                <div style={{ fontFamily: 'Roboto Mono', fontSize: '0.6rem', color: 'var(--text-secondary)' }}>LEVEL 5 CLEARANCE</div>
                            </>
                        ) : (
                            <>
                                <div style={{ fontFamily: 'Oswald', color: 'var(--text-primary)', fontSize: '0.9rem' }}>UNIDENTIFIED</div>
                                <div style={{ fontFamily: 'Roboto Mono', fontSize: '0.6rem', color: 'var(--accent)', textDecoration: 'underline' }}>REQUEST ACCESS</div>
                            </>
                        )}
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Header;
