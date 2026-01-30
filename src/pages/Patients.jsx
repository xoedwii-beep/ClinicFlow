import React from 'react';
import { patientsList } from '../data/mockData';
import { Search, Filter, MoreHorizontal } from 'lucide-react';

const Patients = () => {
    return (
        <div className="patients-page">
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <div>
                    <h2>Patient Records</h2>
                    <p className="text-muted">Directory of registered patients</p>
                </div>
                <div className="flex gap-md">
                    <div className="search-bar" style={{ width: '250px' }}>
                        <Search size={18} className="search-icon" />
                        <input type="text" placeholder="Search patients..." />
                    </div>
                    <button className="icon-btn" style={{ border: '1px solid var(--color-border)' }}>
                        <Filter size={18} />
                    </button>
                </div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: 'var(--color-bg-base)', borderBottom: '1px solid var(--color-border)' }}>
                        <tr>
                            <th style={{ padding: 'var(--spacing-md)' }}>Name</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Age/Gender</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Contact</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Last Visit</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Condition</th>
                            <th style={{ padding: 'var(--spacing-md)' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {patientsList.map(patient => (
                            <tr key={patient.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                <td style={{ padding: 'var(--spacing-md)', fontWeight: 'var(--font-weight-medium)' }}>{patient.name}</td>
                                <td style={{ padding: 'var(--spacing-md)' }}>{patient.age} / {patient.gender}</td>
                                <td style={{ padding: 'var(--spacing-md)' }}>{patient.contact}</td>
                                <td style={{ padding: 'var(--spacing-md)' }}>{patient.lastVisit}</td>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <span className="badge" style={{ backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '4px 8px', borderRadius: '12px' }}>
                                        {patient.condition}
                                    </span>
                                </td>
                                <td style={{ padding: 'var(--spacing-md)' }}>
                                    <button className="icon-btn">
                                        <MoreHorizontal size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Patients;
