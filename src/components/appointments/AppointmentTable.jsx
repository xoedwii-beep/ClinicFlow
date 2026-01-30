import React, { useState, useEffect, useRef } from 'react';
import { MoreVertical, Calendar as CalendarIcon, Clock, User, CheckCircle, Clock as TimeIcon, XCircle, Eye, Edit, Trash2 } from 'lucide-react';
import '../../styles/global.css';

const AppointmentTable = ({ appointments }) => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setActiveDropdown(null);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleDropdown = (id, e) => {
        e.stopPropagation();
        setActiveDropdown(activeDropdown === id ? null : id);
    };

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'completed': return 'var(--color-success)';
            case 'in progress': return 'var(--color-warning)';
            case 'cancelled': return 'var(--color-danger)';
            default: return 'var(--color-primary)';
        }
    };

    const getStatusBg = (status) => {
        switch (status.toLowerCase()) {
            case 'completed': return 'var(--color-success-light)';
            case 'in progress': return 'var(--color-warning-light)';
            case 'cancelled': return 'var(--color-danger-light)';
            default: return 'var(--color-primary-light)';
        }
    };

    return (
        <div className="card" style={{ padding: '0', overflow: 'visible' }}>
            <div className="table-responsive" style={{ overflowX: 'auto', minHeight: '300px' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: 'var(--color-bg-base)', borderBottom: '1px solid var(--color-border)' }}>
                        <tr>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Patient</th>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Doctor</th>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Date & Time</th>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Type</th>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Status</th>
                            <th style={{ padding: 'var(--spacing-md)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map((apt) => (
                            <tr key={apt.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <div className="flex items-center gap-md">
                                        <div className="avatar" style={{ width: '32px', height: '32px', fontSize: '12px' }}>
                                            {apt.patientName.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <span style={{ fontWeight: 'var(--font-weight-medium)' }}>{apt.patientName}</span>
                                    </div>
                                </td>
                                <td style={{ padding: 'var(--spacing-md)' }}>{apt.doctorName}</td>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <div className="flex flex-col">
                                        <span style={{ fontSize: '13px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <CalendarIcon size={12} className="text-muted" /> {apt.date}
                                        </span>
                                        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <Clock size={12} /> {apt.time}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <span className="badge" style={{
                                        padding: '4px 8px',
                                        borderRadius: 'var(--radius-sm)',
                                        backgroundColor: 'var(--color-bg-base)',
                                        border: '1px solid var(--color-border)',
                                        fontSize: '12px'
                                    }}>
                                        {apt.type}
                                    </span>
                                </td>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <span style={{
                                        padding: '4px 10px',
                                        borderRadius: '12px',
                                        backgroundColor: getStatusBg(apt.status),
                                        color: getStatusColor(apt.status),
                                        fontSize: '12px',
                                        fontWeight: 'var(--font-weight-medium)',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px'
                                    }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }}></span>
                                        {apt.status}
                                    </span>
                                </td>
                                <td style={{ padding: 'var(--spacing-md)', position: 'relative' }}>
                                    <button
                                        className="icon-btn"
                                        onClick={(e) => toggleDropdown(apt.id, e)}
                                        style={{ width: '32px', height: '32px', cursor: 'pointer' }}
                                    >
                                        <MoreVertical size={16} />
                                    </button>

                                    {activeDropdown === apt.id && (
                                        <div
                                            ref={dropdownRef}
                                            className="dropdown-menu card"
                                            style={{
                                                position: 'absolute',
                                                right: 'var(--spacing-md)',
                                                top: '40px',
                                                width: '180px',
                                                padding: 'var(--spacing-xs)',
                                                zIndex: 100,
                                                boxShadow: 'var(--shadow-lg)',
                                                border: '1px solid var(--color-border)',
                                                animation: 'fadeIn 0.2s ease-out'
                                            }}
                                        >
                                            <button className="dropdown-item flex items-center gap-sm" style={{ width: '100%', padding: '8px 12px', border: 'none', background: 'transparent', textAlign: 'left', fontSize: '14px', color: 'var(--color-text-main)', borderRadius: 'var(--radius-sm)' }}>
                                                <Eye size={16} /> View Details
                                            </button>
                                            <button className="dropdown-item flex items-center gap-sm" style={{ width: '100%', padding: '8px 12px', border: 'none', background: 'transparent', textAlign: 'left', fontSize: '14px', color: 'var(--color-text-main)', borderRadius: 'var(--radius-sm)' }}>
                                                <Edit size={16} /> Edit Appointment
                                            </button>
                                            <div className="divider" style={{ height: '1px', backgroundColor: 'var(--color-border)', margin: '4px 0' }}></div>
                                            <button className="dropdown-item flex items-center gap-sm" style={{ width: '100%', padding: '8px 12px', border: 'none', background: 'transparent', textAlign: 'left', fontSize: '14px', color: 'var(--color-danger)', borderRadius: 'var(--radius-sm)' }}>
                                                <Trash2 size={16} /> Cancel Visit
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <style>{`
        .dropdown-item:hover {
          background-color: var(--color-bg-base) !important;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </div>
    );
};

export default AppointmentTable;
