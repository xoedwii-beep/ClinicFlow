import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Calendar,
    Users,
    Activity,
    FileText,
    Settings,
    Stethoscope
} from 'lucide-react';
import '../../styles/layout.css';

const Sidebar = () => {
    const navItems = [
        { path: '/', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { path: '/appointments', icon: <Calendar size={20} />, label: 'Appointments' },
        { path: '/queue', icon: <Users size={20} />, label: 'Queue' },
        { path: '/doctors', icon: <Stethoscope size={20} />, label: 'Doctors' },
        { path: '/patients', icon: <Activity size={20} />, label: 'Patients' },
        { path: '/analytics', icon: <FileText size={20} />, label: 'Analytics' },
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-icon">
                    <Activity size={24} color="white" />
                </div>
                <span className="logo-text">ClinicFlow</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `nav-item ${isActive ? 'active' : ''}`
                        }
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-item">
                    <Settings size={20} />
                    <span>Settings</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
