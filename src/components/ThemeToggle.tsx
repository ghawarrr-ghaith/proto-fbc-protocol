import React from 'react';

interface ThemeToggleProps {
    theme: string;
    toggleTheme: () => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, toggleTheme }) => (
    <button
        onClick={toggleTheme}
        className="nav-op-btn"
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        title="Toggle Visual Theme"
    >
        {theme === 'dark' ? '☀' : '☾'}
    </button>
);

export default ThemeToggle;
