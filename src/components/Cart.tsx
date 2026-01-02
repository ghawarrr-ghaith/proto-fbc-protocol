import React from 'react';
import Drawer from './Drawer';
import { Product } from '../types';

interface CartProps {
    isOpen: boolean;
    onClose: () => void;
    items: Product[];
    onRemove: (index: number) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onRemove }) => {
    const total = items.reduce((sum, item) => sum + item.price, 0);

    return (
        <Drawer isOpen={isOpen} onClose={onClose} title="REQUISITION LIST" position="right">
            {items.length === 0 ? (
                <div style={{ color: 'var(--text-secondary)', textAlign: 'center', marginTop: '4rem' }}>
                    NO ITEMS PENDING REQUISITION.
                </div>
            ) : (
                <>
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {items.map((item, index) => (
                            <div key={index} style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', display: 'flex', gap: '1rem' }}>
                                <div style={{ width: '60px', height: '60px', background: item.image }}></div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{item.name}</div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{item.category}</div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
                                        <span style={{ color: 'var(--accent)' }}>${item.price}</span>
                                        <button
                                            onClick={() => onRemove(index)}
                                            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
                                        >
                                            REMOVE
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ borderTop: '2px solid var(--accent)', paddingTop: '1rem', marginTop: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            <span>TOTAL</span>
                            <span>${total}</span>
                        </div>
                        <button className="bureau-btn" style={{ width: '100%' }} onClick={() => alert('ORDER PROCESSED.')}>
                            FINALIZE REQUISITION
                        </button>
                    </div>
                </>
            )}
        </Drawer>
    );
};

export default Cart;
