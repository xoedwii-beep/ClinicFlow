import React from 'react';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

const DoctorCard = ({ doctor, onStatusChange }) => {
    const statusColors = {
        'Available': 'var(--color-success)',
        'Busy': 'var(--color-warning)',
        'Off-duty': 'var(--color-text-muted)'
    };

    const statusBg = {
        'Available': 'var(--color-success-light)',
        'Busy': 'var(--color-warning-light)',
        'Off-duty': 'var(--color-bg-base)'
    };

    return (
        <div className="card doctor-card flex flex-col items-center text-center" style={{ position: 'relative' }}>
            <div className="avatar" style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary-light)',
                color: 'var(--color-primary)',
                fontSize: '2rem',
                fontWeight: 'bold',
                marginBottom: 'var(--spacing-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {doctor.name.split(' ').slice(1).map(n => n[0]).join('')}
            </div>

            <h3 style={{ margin: '0 0 var(--spacing-xs) 0' }}>{doctor.name}</h3>
            <p className="text-muted" style={{ margin: 0, fontSize: 'var(--font-size-sm)' }}>{doctor.specialization}</p>

            <div style={{ margin: 'var(--spacing-md) 0', width: '100%' }}>
                <div className="flex justify-between items-center" style={{ fontSize: '13px', marginBottom: '8px', color: 'var(--color-text-muted)' }}>
                    <span className="flex items-center gap-xs"><Clock size={14} style={{ marginRight: '4px' }} /> Mon - Fri</span>
                    <span>9:00 AM - 5:00 PM</span>
                </div>
            </div>

            <div className="flex gap-sm" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <button className="icon-btn" style={{ border: '1px solid var(--color-border)' }}>
                    <Phone size={16} />
                </button>
                <button className="icon-btn" style={{ border: '1px solid var(--color-border)' }}>
                    <Mail size={16} />
                </button>
            </div>

            <div style={{ width: '100%', marginTop: 'auto' }}>
                <select
                    value={doctor.status}
                    onChange={(e) => onStatusChange(doctor.id, e.target.value)}
                    style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${statusColors[doctor.status] || 'var(--color-border)'}`,
                        backgroundColor: statusBg[doctor.status] || 'white',
                        color: statusColors[doctor.status] || 'black',
                        fontWeight: 'var(--font-weight-medium)',
                        cursor: 'pointer',
                        textAlign: 'center'
                    }}
                >
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="Off-duty">Off-duty</option>
                </select>
            </div>
        </div>
    );
};

export default DoctorCard;
