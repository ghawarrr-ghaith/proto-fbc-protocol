import React from 'react';
import { Product } from '../types';
import { getStatusColor } from '../utils';

interface CompareModalProps {
    isOpen: boolean;
    onClose: () => void;
    products: Product[];
    onRemove: (id: string) => void;
}

const CompareModal: React.FC<CompareModalProps> = ({ isOpen, onClose, products, onRemove }) => {
    if (!isOpen) return null;

    // Get all unique spec keys
    const allSpecKeys: string[] = Array.from(new Set(products.flatMap(p => Object.keys(p.specs))));

    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '95vw', height: '90vh' }}>
                <div className="modal-header">
                    <h2 style={{ fontSize: '1.5rem' }}>COMPARISON MATRIX</h2>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>

                <div style={{ padding: '2rem', overflowY: 'auto' }}>
                    {products.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>NO DATASETS SELECTED.</div>
                    ) : (
                        <div className="compare-table-container">
                            <table className="compare-table">
                                <tbody>
                                    <tr>
                                        <th>VISUAL</th>
                                        {products.map(p => (
                                            <td key={p.id} className="compare-header-cell">
                                                <button className="compare-remove-btn" onClick={() => onRemove(p.id)} title="Remove from comparison">×</button>
                                                <div style={{ height: '100px', background: p.image, marginBottom: '1rem' }} />
                                            </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        <th>UNIT ID</th>
                                        {products.map(p => (
                                            <td key={p.id}>
                                                <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{p.name}</div>
                                                <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{p.id}</div>
                                            </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        <th>COST</th>
                                        {products.map(p => (
                                            <td key={p.id} style={{ color: 'var(--accent)', fontWeight: 'bold' }}>
                                                ${p.price}
                                            </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        <th>STATUS</th>
                                        {products.map(p => (
                                            <td key={p.id} style={{ color: getStatusColor(p.status) }}>
                                                {p.status}
                                            </td>
                                        ))}
                                    </tr>
                                    <tr>
                                        <th>CATEGORY</th>
                                        {products.map(p => (
                                            <td key={p.id}>{p.category}</td>
                                        ))}
                                    </tr>
                                    {/* Separator */}
                                    <tr>
                                        <td colSpan={products.length + 1} style={{ background: 'var(--bg-primary)', padding: '0.5rem' }}>
                                            <span style={{ color: 'var(--accent)', fontSize: '0.8rem', letterSpacing: '2px' }}>TECHNICAL SPECS</span>
                                        </td>
                                    </tr>
                                    {allSpecKeys.map(key => (
                                        <tr key={key}>
                                            <th>{key}</th>
                                            {products.map(p => (
                                                <td key={p.id}>
                                                    {p.specs[key] || <span style={{ color: 'var(--text-secondary)', opacity: 0.5 }}>-</span>}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CompareModal;
