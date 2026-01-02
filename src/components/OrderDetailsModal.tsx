import React from 'react';
import { Order } from '../types';
import { PRODUCTS } from '../data/mockData';

interface OrderDetailsModalProps {
    order: Order | null;
    onClose: () => void;
}

const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, onClose }) => {
    if (!order) return null;

    const steps = ['PROCESSING', 'SHIPPED', 'DELIVERED'];
    const currentStep = steps.indexOf(order.status) !== -1 ? steps.indexOf(order.status) : 0;

    // Resolve product details
    const orderItems = order.items.map(itemId => PRODUCTS.find(p => p.id === itemId)).filter(Boolean);

    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', maxHeight: '90vh' }}>
                <div className="modal-header">
                    <h2 style={{ fontSize: '1.2rem' }}>MANIFEST: {order.id}</h2>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>

                <div style={{ padding: '2rem', overflowY: 'auto' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '2rem' }}>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>DATE OF REQUISITION</div>
                            <div style={{ fontFamily: 'Roboto Mono', fontWeight: 'bold' }}>{order.date}</div>
                        </div>
                        <div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>TOTAL COST</div>
                            <div style={{ fontFamily: 'Roboto Mono', fontWeight: 'bold', color: 'var(--accent)' }}>${order.total}</div>
                        </div>
                    </div>

                    <div className="manifest-timeline">
                        {steps.map((step, idx) => (
                            <div key={step} className={`timeline-point ${idx <= currentStep ? 'active' : ''}`}>
                                <div className="timeline-dot" />
                                <div className="timeline-label">{step}</div>
                            </div>
                        ))}
                    </div>

                    <h3 style={{ marginBottom: '1rem', fontSize: '1rem' }}>CARGO CONTENT</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                        {orderItems.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', gap: '1rem', border: '1px solid var(--border)', padding: '1rem', background: 'var(--bg-primary)' }}>
                                {item && (
                                    <>
                                        <div style={{ width: '60px', height: '60px', background: item.image }} />
                                        <div>
                                            <div style={{ fontWeight: 'bold' }}>{item.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.category} // {item.id}</div>
                                        </div>
                                        <div style={{ marginLeft: 'auto', fontWeight: 'bold' }}>${item.price}</div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div style={{ border: '1px solid var(--border)', padding: '1rem' }}>
                            <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>SHIPPING VECTOR</h4>
                            <div style={{ fontFamily: 'Roboto Mono', fontSize: '0.9rem', lineHeight: '1.5' }}>
                                {order.shipping.street}<br />
                                {order.shipping.city}, {order.shipping.zip}<br />
                                {order.shipping.country}
                            </div>
                        </div>
                        <div style={{ border: '1px solid var(--border)', padding: '1rem' }}>
                            <h4 style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>PAYMENT CHANNEL</h4>
                            <div style={{ fontFamily: 'Roboto Mono', fontSize: '0.9rem' }}>
                                VISA ENDING IN **** 4242
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailsModal;
