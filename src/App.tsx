import React, { useState, useEffect } from 'react';
import { PRODUCTS, CATEGORIES } from './data/mockData';
import { Product, User } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import WishlistSidebar from './components/WishlistSidebar';
import AuthModal from './components/AuthModal';
import AIBuilderModal from './components/AIBuilderModal';
import CompareBar from './components/CompareBar';
import CompareModal from './components/CompareModal';
import CategoriesPage from './pages/CategoriesPage';
import ProductPage from './pages/ProductPage';
import ProfilePage from './pages/ProfilePage';

const App = () => {
    const [theme, setTheme] = useState('dark');
    const [currentView, setCurrentView] = useState('CATALOG'); // 'CATALOG', 'PRODUCT', 'PROFILE', 'CATEGORIES'
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [cartOpen, setCartOpen] = useState(false);
    const [cart, setCart] = useState<Product[]>([]);
    const [wishlistOpen, setWishlistOpen] = useState(false);
    const [wishlist, setWishlist] = useState<Product[]>([]);
    const [compareList, setCompareList] = useState<Product[]>([]);
    const [compareModalOpen, setCompareModalOpen] = useState(false);
    const [category, setCategory] = useState('ALL');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortOption, setSortOption] = useState('DEFAULT');
    const [displayedProducts, setDisplayedProducts] = useState<Product[]>([]);
    const [isProcessing, setIsProcessing] = useState(true);

    // Auth State
    const [user, setUser] = useState<User | null>(null);
    const [authMode, setAuthMode] = useState<'LOGIN' | 'SIGNUP' | null>(null);

    // AI Builder State
    const [aiBuilderOpen, setAiBuilderOpen] = useState(false);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

    const addToCart = (product: Product) => {
        setCart([...cart, product]);
        setCartOpen(true); // Auto open cart on add
    };

    const addBuildToCart = (products: Product[]) => {
        setCart([...cart, ...products]);
        setCartOpen(true);
    };

    const removeFromCart = (index: number) => setCart(cart.filter((_, i) => i !== index));

    const toggleWishlist = (product: Product) => {
        const exists = wishlist.find(item => item.id === product.id);
        if (exists) {
            setWishlist(wishlist.filter(item => item.id !== product.id));
        } else {
            setWishlist([...wishlist, product]);
        }
    };

    const isInWishlist = (product: Product) => !!wishlist.find(item => item.id === product.id);

    const moveWishlistToCart = (product: Product) => {
        addToCart(product);
        setWishlist(wishlist.filter(item => item.id !== product.id));
    };

    const toggleCompare = (product: Product) => {
        const exists = compareList.find(item => item.id === product.id);
        if (exists) {
            setCompareList(compareList.filter(item => item.id !== product.id));
        } else {
            if (compareList.length < 4) {
                setCompareList([...compareList, product]);
            } else {
                alert("COMPARISON BUFFER FULL. MAXIMUM 4 UNITS.");
            }
        }
    };

    const isCompareSelected = (product: Product) => !!compareList.find(item => item.id === product.id);

    const handleLogin = (username: string) => {
        // Generate a random Agent ID
        const agentId = `AGT-${Math.floor(1000 + Math.random() * 9000)}`;
        setUser({ name: username.toUpperCase(), id: agentId });
        setAuthMode(null);
    };

    const handleLogout = () => {
        setUser(null);
        setCart([]);
        setWishlist([]);
        setCompareList([]);
        setCurrentView('CATALOG'); // Reset to catalog on logout
        setSelectedProduct(null);
    };

    const navigateToProduct = (product: Product) => {
        setSelectedProduct(product);
        setCurrentView('PRODUCT');
    };

    const navigateToCatalog = () => {
        setSelectedProduct(null);
        setCurrentView('CATALOG');
    };

    const navigateToCategories = () => {
        setSelectedProduct(null);
        setCurrentView('CATEGORIES');
    }

    const navigateToProfile = () => {
        if (user) {
            setCurrentView('PROFILE');
            setSelectedProduct(null);
        } else {
            setAuthMode('LOGIN');
        }
    };

    useEffect(() => {
        setIsProcessing(true);

        const timer = setTimeout(() => {
            let result = PRODUCTS;

            if (category !== 'ALL') {
                result = result.filter(p => p.category === category);
            }

            if (searchQuery) {
                const lowerQuery = searchQuery.toLowerCase();
                result = result.filter(p =>
                    p.name.toLowerCase().includes(lowerQuery) ||
                    p.category.toLowerCase().includes(lowerQuery) ||
                    p.tagline.toLowerCase().includes(lowerQuery) ||
                    p.id.toLowerCase().includes(lowerQuery)
                );
            }

            // Sort logic
            if (sortOption !== 'DEFAULT') {
                result = [...result];
                switch (sortOption) {
                    case 'PRICE_ASC':
                        result.sort((a, b) => a.price - b.price);
                        break;
                    case 'PRICE_DESC':
                        result.sort((a, b) => b.price - a.price);
                        break;
                    case 'NAME_ASC':
                        result.sort((a, b) => a.name.localeCompare(b.name));
                        break;
                    case 'STATUS':
                        result.sort((a, b) => a.status.localeCompare(b.status));
                        break;
                }
            }

            setDisplayedProducts(result);
            setIsProcessing(false);
        }, 600);

        return () => clearTimeout(timer);
    }, [category, searchQuery, sortOption]);

    useEffect(() => {
        if ((searchQuery) && currentView !== 'PROFILE' && currentView !== 'PRODUCT') {
            navigateToCatalog();
        }
    }, [searchQuery]);

    return (
        <div className="grid-bg">
            <div className="floating-shape" style={{ top: '10%', left: '-5%', width: '300px', height: '300px', border: '2px solid var(--accent)', transform: 'rotate(45deg)' }} aria-hidden="true" />
            <div className="floating-shape" style={{ bottom: '20%', right: '-10%', width: '500px', height: '500px', background: 'var(--bg-secondary)', borderRadius: '50%' }} aria-hidden="true" />

            {/* Header System */}
            <Header
                user={user}
                theme={theme}
                toggleTheme={toggleTheme}
                navigateToCatalog={navigateToCatalog}
                navigateToCategories={navigateToCategories}
                navigateToProfile={navigateToProfile}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                wishlistCount={wishlist.length}
                setWishlistOpen={setWishlistOpen}
                cartCount={cart.length}
                setCartOpen={setCartOpen}
                setAuthMode={setAuthMode}
            />

            {/* Main Content Switch */}
            {currentView === 'PRODUCT' && selectedProduct ? (
                <ProductPage
                    product={selectedProduct}
                    onBack={navigateToCatalog}
                    onAddToCart={addToCart}
                    isWishlisted={isInWishlist(selectedProduct)}
                    onToggleWishlist={toggleWishlist}
                    onNavigate={(p) => navigateToProduct(p)}
                    isCompareSelected={isCompareSelected(selectedProduct)}
                    onToggleCompare={toggleCompare}
                />
            ) : currentView === 'PROFILE' && user ? (
                <ProfilePage
                    user={user}
                    wishlist={wishlist}
                    onLogout={handleLogout}
                    onNavigateToProduct={navigateToProduct}
                    onRemoveFromWishlist={(item) => toggleWishlist(item)}
                    onMoveToCart={moveWishlistToCart}
                    theme={theme}
                    toggleTheme={toggleTheme}
                />
            ) : currentView === 'CATEGORIES' ? (
                <CategoriesPage onSelectCategory={(cat) => {
                    setCategory(cat);
                    setSearchQuery('');
                    navigateToCatalog();
                }} />
            ) : (
                <>
                    {/* Hero Section */}
                    <header className="responsive-padding" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                        <div className="red-block" style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                            WARNING: EXTREME PERFORMANCE DETECTED
                        </div>
                        <h1 style={{ marginBottom: '2rem', lineHeight: 0.9 }}>
                            OBJECTS OF POWER
                        </h1>
                        <p style={{ maxWidth: '600px', margin: '0 auto 3rem', fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                            Constructs designed for digital domination. Authorized personnel only.
                            Ensure containment protocols are active before engaging.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button
                                className="bureau-btn"
                                onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
                                aria-label="Scroll to product catalog"
                            >
                                BROWSE ASSETS
                            </button>
                            <button
                                className="bureau-btn"
                                style={{ background: 'var(--accent)', color: 'white', borderColor: 'var(--accent)' }}
                                onClick={() => setAiBuilderOpen(true)}
                            >
                                INITIATE SYSTEM ARCHITECT
                            </button>
                            <button
                                className="bureau-btn"
                                style={{ borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}
                                onClick={navigateToCategories}
                            >
                                VIEW DEPARTMENTS
                            </button>
                        </div>
                    </header>

                    {/* Product Grid */}
                    <main id="catalog" style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                            <div>
                                <h2 style={{ fontSize: '2rem' }}>AVAILABLE UNITS</h2>
                                <span style={{ fontFamily: 'Roboto Mono', color: 'var(--accent)' }}>
                                    SECTOR: {category} // {isProcessing ? 'CALCULATING...' : `${displayedProducts.length} UNITS`}
                                </span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <label htmlFor="sort-select" style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', fontSize: '0.9rem' }}>Sort Protocol:</label>
                                <select
                                    id="sort-select"
                                    className="bureau-select"
                                    value={sortOption}
                                    onChange={(e) => setSortOption(e.target.value)}
                                    aria-label="Sort products"
                                    disabled={isProcessing}
                                >
                                    <option value="DEFAULT">DEFAULT</option>
                                    <option value="PRICE_ASC">PRICE: LOW - HIGH</option>
                                    <option value="PRICE_DESC">PRICE: HIGH - LOW</option>
                                    <option value="NAME_ASC">NAME: A - Z</option>
                                    <option value="STATUS">STATUS: A - Z</option>
                                </select>
                            </div>
                        </div>

                        {/* Categories / Departments */}
                        <div className="filter-bar" role="group" aria-label="Product Categories">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat}
                                    className={`filter-btn ${category === cat ? 'active' : ''}`}
                                    onClick={() => setCategory(cat)}
                                    aria-pressed={category === cat}
                                    disabled={isProcessing}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {isProcessing ? (
                            <LoadingSpinner />
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                                {displayedProducts.map(p => (
                                    <ProductCard
                                        key={p.id}
                                        product={p}
                                        onClick={navigateToProduct}
                                        isWishlisted={isInWishlist(p)}
                                        onToggleWishlist={toggleWishlist}
                                        isCompareSelected={isCompareSelected(p)}
                                        onToggleCompare={toggleCompare}
                                    />
                                ))}
                            </div>
                        )}

                        {!isProcessing && displayedProducts.length === 0 && (
                            <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }} role="status">
                                NO ASSETS FOUND IN THIS CLASSIFICATION.
                            </div>
                        )}
                    </main>
                </>
            )}

            {/* Footer */}
            <Footer />

            {/* Overlays */}
            <Cart
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
                items={cart}
                onRemove={removeFromCart}
            />
            <WishlistSidebar
                isOpen={wishlistOpen}
                onClose={() => setWishlistOpen(false)}
                items={wishlist}
                onRemove={(item) => toggleWishlist(item)}
                onMoveToCart={moveWishlistToCart}
            />
            <AuthModal
                mode={authMode}
                onClose={() => setAuthMode(null)}
                onAuthenticate={handleLogin}
                onSwitchMode={() => setAuthMode(prev => prev === 'LOGIN' ? 'SIGNUP' : 'LOGIN')}
            />
            <AIBuilderModal
                isOpen={aiBuilderOpen}
                onClose={() => setAiBuilderOpen(false)}
                onAddBuildToCart={addBuildToCart}
            />
            <CompareBar
                count={compareList.length}
                onClear={() => setCompareList([])}
                onView={() => setCompareModalOpen(true)}
            />
            <CompareModal
                isOpen={compareModalOpen}
                onClose={() => setCompareModalOpen(false)}
                products={compareList}
                onRemove={(id) => setCompareList(compareList.filter(p => p.id !== id))}
            />
        </div>
    );
};

export default App;
