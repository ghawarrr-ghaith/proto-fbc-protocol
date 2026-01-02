import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ background: 'var(--bg-secondary)', padding: '4rem 2rem', borderTop: '2px solid var(--accent)', marginTop: '4rem' }}>
            <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
                <div>
                    <h3 style={{ marginBottom: '1.5rem' }}>CENTRAL PROCESSING</h3>
                    <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
                        We provide the tools necessary for inter-dimensional computation.
                        All units are pre-tested for resonance stability.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>SECTORS</h4>
                    <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-primary)' }}>
                        <li style={{ marginBottom: '0.5rem' }}>Research & Design</li>
                        <li style={{ marginBottom: '0.5rem' }}>Logistics</li>
                        <li style={{ marginBottom: '0.5rem' }}>Containment</li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>SECURE CHANNEL</h4>
                    <div style={{ fontFamily: 'Roboto Mono', fontSize: '1.5rem' }}>1-800-CONTROL</div>
                </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                © {new Date().getFullYear()} FEDERAL BUREAU OF COMPUTING. NO UNAUTHORIZED ACCESS.
            </div>
        </footer>
    );
}

export default Footer;
