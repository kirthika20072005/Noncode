import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home', icon: '⌂' },
        { path: '/courses', label: 'Courses', icon: '◉' },
        { path: '/assessment', label: 'Assessment', icon: '◈' },
        { path: '/projects', label: 'Projects', icon: '◆' },
        { path: '/jobs', label: 'Jobs', icon: '◎' },
        { path: '/tools', label: 'Tools', icon: '◇' },
        { path: '/mock-interview', label: 'Mock Interview', icon: '◐' }
    ];

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="logo-icon">◈</span>
                    <span className="logo-text">SkillForge</span>
                </Link>

                <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span className="nav-label">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                <div className="header-actions">
                    <button className="notification-btn">
                        <span className="notification-icon">◎</span>
                        <span className="notification-badge">3</span>
                    </button>

                    <div className="user-menu">
                        <button className="user-avatar">
                            <span>◐</span>
                        </button>
                    </div>
                </div>

                <button
                    className="mobile-menu-btn"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
};

export default Header;