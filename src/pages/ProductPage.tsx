import React, { useMemo, useEffect } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data/mockData';
import { getStatusColor } from '../utils';

interface ProductPageProps {
    product: Product;
    onBack: () => void;
    onAddToCart: (product: Product) => void;
    isWishlisted: boolean;
    onToggleWishlist: (product: Product) => void;
    onNavigate: (product: Product) => void;
    isCompareSelected: boolean;
    onToggleCompare: (product: Product) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ product, onBack, onAddToCart, isWishlisted, onToggleWishlist, onNavigate, isCompareSelected, onToggleCompare }) => {
    // Related products logic
    const related = useMemo(() => {
        return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);
    }, [product]);

    const statusColor = getStatusColor(product.status);

    // Scroll to top on mount
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [product]);

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 2rem 6rem', minHeight: '80vh', animation: 'fadeIn 0.5s ease' }}>
            <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        
        /* Custom Scrollbar for Carousel */
        .related-carousel::-webkit-scrollbar {
          height: 8px;
          background: var(--bg-secondary);
          border: 1px solid var(--border);
        }
        .related-carousel::-webkit-scrollbar-thumb {
          background: var(--accent);
          border-radius: 0;
        }
        .related-carousel::-webkit-scrollbar-thumb:hover {
          background: var(--text-primary);
        }
        .related-carousel {
          scrollbar-width: thin;
          scrollbar-color: var(--accent) var(--bg-secondary);
        }
      `}</style>

            {/* Breadcrumbs */}
            <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                <button
                    onClick={onBack}
                    style={{
                        background: 'none', border: 'none', color: 'var(--text-primary)',
                        cursor: 'pointer', fontFamily: 'Roboto Mono', textTransform: 'uppercase',
                        display: 'flex', alignItems: 'center', gap: '0.5rem'
                    }}
                >
                    ← RETURN TO CATALOG
                </button>
                <span>/</span>
                <span>{product.category}</span>
                <span>/</span>
                <span style={{ color: 'var(--accent)' }}>{product.id}</span>
            </div>

            <div className="product-detail-layout">
                {/* Visual */}
                <div style={{ position: 'relative' }}>
                    <div style={{
                        width: '100%', aspectRatio: '1/1', background: product.image,
                        position: 'relative', border: '1px solid var(--border)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                    }}>
                        {/* Badge */}
                        <div style={{
                            position: 'absolute', top: '20px', right: '20px',
                            background: 'rgba(0,0,0,0.9)',
                            border: `1px solid ${statusColor}`,
                            padding: '8px 16px',
                            display: 'flex', alignItems: 'center', gap: '8px',
                            backdropFilter: 'blur(10px)',
                            boxShadow: `0 0 20px ${statusColor}44`
                        }}>
                            <div style={{ width: '8px', height: '8px', backgroundColor: statusColor, borderRadius: '50%', boxShadow: `0 0 8px ${statusColor}` }} />
                            <span style={{ color: statusColor, fontFamily: 'Roboto Mono', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '1px' }}>
                                {product.status}
                            </span>
                        </div>

                        <div style={{
                            position: 'absolute', bottom: '-20px', left: '-20px',
                            background: 'var(--bg-secondary)', border: '2px solid var(--accent)',
                            padding: '1rem 2rem', fontFamily: 'Oswald', fontSize: '1.5rem',
                            color: 'var(--text-primary)', zIndex: 2
                        }}>
                            FIG. {product.id.split('-')[1]}
                        </div>
                    </div>
                </div>

                {/* Data */}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.1, marginBottom: '0.5rem' }}>{product.name}</h1>
                    <div style={{ fontFamily: 'Roboto Mono', color: 'var(--accent)', fontSize: '1.2rem', marginBottom: '2rem', letterSpacing: '1px' }}>
             // {product.tagline}
                    </div>

                    <div style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '2rem', fontFamily: 'Oswald' }}>
                        ${product.price}
                    </div>

                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '3rem', fontSize: '1.1rem' }}>
                        This unit is engineered for maximum operational efficiency in high-stress environments.
                        Contains advanced cooling protocols and reality-anchoring hardware to prevent dissonant system failures.
                        Authorized for Class-A personnel.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                        <button
                            className="bureau-btn"
                            onClick={() => onAddToCart(product)}
                        >
                            INITIATE ACQUISITION
                        </button>
                        <button
                            className="bureau-btn"
                            style={{ borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }}
                            onClick={() => onToggleWishlist(product)}
                        >
                            {isWishlisted ? 'UNTRACK ASSET' : 'TRACK ASSET'}
                        </button>
                    </div>

                    <button
                        className={`bureau-btn ${isCompareSelected ? 'active' : ''}`}
                        style={{ borderColor: isCompareSelected ? 'var(--accent)' : 'var(--text-secondary)', color: isCompareSelected ? '#fff' : 'var(--text-secondary)', width: '100%', marginBottom: '3rem' }}
                        onClick={() => onToggleCompare(product)}
                    >
                        {isCompareSelected ? '[x] REMOVE FROM COMPARISON' : '[ ] ADD TO COMPARISON'}
                    </button>

                    <div>
                        <h3 style={{ borderBottom: '2px solid var(--accent)', paddingBottom: '0.5rem', marginBottom: '1.5rem' }}>TECHNICAL SPECIFICATIONS</h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {Object.entries(product.specs).map(([key, value]) => (
                                <div key={key} style={{ display: 'grid', gridTemplateColumns: '150px 1fr', alignItems: 'center' }}>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase' }}>{key}</span>
                                    <span style={{ fontFamily: 'Roboto Mono', borderBottom: '1px solid var(--grid-line)', paddingBottom: '0.2rem' }}>{value as any}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Related */}
            {related.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: '4rem' }}>
                    <h3 style={{ marginBottom: '2rem', fontSize: '2rem' }}>CROSS-REFERENCE: RELATED ENTITIES</h3>
                    <div
                        className="related-carousel"
                        style={{
                            display: 'flex',
                            overflowX: 'auto',
                            gap: '2rem',
                            paddingBottom: '2rem',
                            scrollSnapType: 'x mandatory'
                        }}
                    >
                        {related.map(p => (
                            <div
                                key={p.id}
                                className="card"
                                style={{
                                    cursor: 'pointer',
                                    minWidth: '350px',
                                    flex: '0 0 350px',
                                    scrollSnapAlign: 'start'
                                }}
                                onClick={() => onNavigate(p)}
                            >
                                <div style={{ height: '200px', background: p.image, marginBottom: '1rem', position: 'relative' }}>
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, background: 'var(--accent)', color: 'white', padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>
                                        {p.id}
                                    </div>
                                </div>
                                <h4 style={{ fontSize: '1.2rem' }}>{p.name}</h4>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.5rem 0' }}>{p.category}</div>
                                <div style={{ fontWeight: 'bold' }}>${p.price}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductPage;
