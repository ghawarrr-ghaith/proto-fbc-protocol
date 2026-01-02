import React from 'react';

interface DrawerProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    position?: 'left' | 'right';
    children?: React.ReactNode;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, title, position = 'right', children }) => {
    return (
        <>
            <div
                className={`drawer-overlay ${isOpen ? 'open' : ''}`}
                onClick={onClose}
                aria-hidden="true"
            />
            <div
                className={`drawer ${position} ${isOpen ? 'open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-label={title}
            >
                <div className="drawer-header">
                    <h2 style={{ fontSize: '1.5rem', margin: 0, fontFamily: 'Oswald' }}>{title}</h2>
                    <button onClick={onClose} className="drawer-close-btn" aria-label="Close drawer">×</button>
                </div>
                <div className="drawer-content">
                    {children}
                </div>
            </div>
        </>
    );
};

export default Drawer;
