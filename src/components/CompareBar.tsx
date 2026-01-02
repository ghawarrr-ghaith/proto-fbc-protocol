import React from 'react';

interface CompareBarProps {
    count: number;
    onClear: () => void;
    onView: () => void;
}

const CompareBar: React.FC<CompareBarProps> = ({ count, onClear, onView }) => {
    return (
        <div className={`compare-bar ${count > 0 ? 'visible' : ''}`}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', justifyContent: 'center' }}>
                <h3 style={{ fontSize: '1.2rem', margin: 0 }}>COMPARE PROTOCOL</h3>
                <span style={{ fontFamily: 'Roboto Mono' }}>{count} UNIT{count !== 1 ? 'S' : ''} SELECTED</span>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="bureau-btn" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }} onClick={onClear}>
                    CLEAR
                </button>
                <button className="bureau-btn" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }} onClick={onView}>
                    INITIATE COMPARISON
                </button>
            </div>
        </div>
    )
}

export default CompareBar;
