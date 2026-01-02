import React, { useState } from 'react';

interface AuthModalProps {
    mode: 'LOGIN' | 'SIGNUP' | null;
    onClose: () => void;
    onAuthenticate: (username: string) => void;
    onSwitchMode: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode, onClose, onAuthenticate, onSwitchMode }) => {
    if (!mode) return null;
    const [username, setUsername] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim()) onAuthenticate(username);
    };

    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
                <div className="modal-header">
                    <h2 style={{ fontSize: '1.2rem' }}>{mode === 'LOGIN' ? 'IDENTIFICATION' : 'NEW REGISTRATION'}</h2>
                    <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>
                <div style={{ padding: '2rem' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="bureau-input-group">
                            <label className="bureau-label">AGENT ID / USERNAME</label>
                            <input
                                type="text"
                                className="bureau-input"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                autoFocus
                                required
                            />
                        </div>
                        <div className="bureau-input-group">
                            <label className="bureau-label">ACCESS CODE</label>
                            <input
                                type="password"
                                className="bureau-input"
                                defaultValue="password123"
                            />
                        </div>
                        <button type="submit" className="bureau-btn" style={{ width: '100%' }}>
                            {mode === 'LOGIN' ? 'AUTHENTICATE' : 'REGISTER'}
                        </button>
                    </form>
                    <div className="auth-switch">
                        {mode === 'LOGIN' ? "NO CREDENTIALS?" : "ALREADY REGISTERED?"}
                        <button onClick={onSwitchMode}>
                            {mode === 'LOGIN' ? "REQUEST CLEARANCE" : "LOGIN"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
