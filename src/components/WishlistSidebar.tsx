import React from 'react';
import Drawer from './Drawer';
import { Product } from '../types';

interface WishlistSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    items: Product[];
    onRemove: (item: Product) => void;
    onMoveToCart: (item: Product) => void;
}

const WishlistSidebar: React.FC<WishlistSidebarProps> = ({ isOpen, onClose, items, onRemove, onMoveToCart }) => {
    return (
        <Drawer isOpen={isOpen} onClose={onClose} title="TRACKED ASSETS" position="left">
            {items.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '4rem' }}>
                    NO ASSETS TRACKED.
                </div>
            ) : (
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {items.map((item) => (
                        <div key={item.id} style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', display: 'flex', gap: '1rem' }}>
                            <div style={{ width: '60px', height: '60px', background: item.image }}></div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.name}</div>
                                <div style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>${item.price}</div>
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                    <button
                                        onClick={() => onMoveToCart(item)}
                                        style={{ background: 'none', border: 'none', color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
                                    >
                                        ADD TO CART
                                    </button>
                                    <button
                                        onClick={() => onRemove(item)}
                                        style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
                                    >
                                        REMOVE
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Drawer>
    );
};

export default WishlistSidebar;
