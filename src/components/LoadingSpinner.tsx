import React from 'react';

const LoadingSpinner: React.FC = () => (
    <div className="loader-container" role="status" aria-live="polite">
        <div className="loader-ring">
            <div></div><div></div><div></div><div></div>
        </div>
        <div className="loading-text">PROCESSING // ACCESSING ARCHIVES</div>
    </div>
);

export default LoadingSpinner;
