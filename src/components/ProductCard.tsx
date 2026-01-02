import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
    isWishlisted: boolean;
    onToggleWishlist: (product: Product) => void;
    isCompareSelected: boolean;
    onToggleCompare: (product: Product) => void;
}

const getStatusColor = (status: string) => {
    const s = status.toUpperCase();
    if (['LOW STOCK', 'LIMITED'].includes(s)) return '#ffb700'; // Warning (Amber)
    if (['BACKORDER', 'OUT OF STOCK'].includes(s)) return 'var(--accent)'; // Critical (Red)
    return '#00ff9d'; // Optimal (Bright Cyber Green)
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, isWishlisted, onToggleWishlist, isCompareSelected, onToggleCompare }) => {
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick(product);
        }
    };

    const statusColor = getStatusColor(product.status);

    return (
        <div
            className="card"
            onClick={() => onClick(product)}
            role="button"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            aria-label={`View details for ${product.name}`}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div className="red-block" aria-hidden="true">{product.id}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                        className={`compare-toggle ${isCompareSelected ? 'active' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleCompare(product);
                        }}
                        title="Add to comparison"
                    >
                        {isCompareSelected ? '[x] COMPARE' : '[ ] COMPARE'}
                    </button>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{product.category}</div>
                </div>
            </div>

            <div style={{ height: '200px', background: product.image, marginBottom: '1rem', position: 'relative', overflow: 'hidden' }} aria-hidden="true">
                <button
                    className={`card-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                    }}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    title={isWishlisted ? "Remove from Tracked Assets" : "Add to Tracked Assets"}
                >
                    ★
                </button>

                <div style={{
                    position: 'absolute', bottom: '10px', left: '10px',
                    fontFamily: 'Oswald', fontSize: '4rem', opacity: 0.1,
                    color: 'white', lineHeight: 1
                }}>
                    {product.category.substring(0, 3)}
                </div>

                {/* Stock Status Badge - Floating HUD Style */}
                <div style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: 'rgba(0,0,0,0.85)',
                    border: `1px solid ${statusColor}`,
                    padding: '4px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    zIndex: 1,
                    backdropFilter: 'blur(4px)',
                    boxShadow: `0 0 10px ${statusColor}33`
                }}>
                    <div style={{
                        width: '6px',
                        height: '6px',
                        backgroundColor: statusColor,
                        borderRadius: '50%',
                        boxShadow: `0 0 5px ${statusColor}`
                    }} />
                    <span style={{
                        color: statusColor,
                        fontFamily: 'Roboto Mono',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        letterSpacing: '1px'
                    }}>
                        {product.status}
                    </span>
                </div>
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                {product.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.5rem 0 1.5rem', flex: 1 }}>
                {product.tagline}
            </p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>${product.price}</span>
                <span style={{ borderBottom: '1px solid var(--accent)', fontSize: '0.8rem' }} aria-hidden="true">VIEW SPECS</span>
            </div>
        </div>
    );
};

export default ProductCard;
