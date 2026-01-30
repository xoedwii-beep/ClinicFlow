import React from 'react';
import { Search, Bell, User } from 'lucide-react';
import '../../styles/layout.css';

const Header = ({ title }) => {
    return (
        <header className="header">
            <div className="header-title">
                <h1>{title}</h1>
                <p className="text-muted">Friday, 30th Jan 2026</p>
            </div>

            <div className="header-actions">
                <div className="search-bar">
                    <Search size={18} className="search-icon" />
                    <input type="text" placeholder="Search patients, doctors..." />
                </div>

                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="badge">3</span>
                </button>

                <div className="user-profile">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <div className="user-info">
                        <span className="user-name">Dr. Sarah Wilson</span>
                        <span className="user-role">Admin</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
