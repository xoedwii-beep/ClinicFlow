import React, { useState } from 'react';
import { doctorsList } from '../../data/mockData';

const AppointmentForm = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        patientName: '',
        doctorName: '',
        date: '',
        time: '',
        type: 'Consultation',
        notes: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Patient Name</label>
                <input
                    type="text"
                    name="patientName"
                    value={formData.patientName}
                    onChange={handleChange}
                    required
                    placeholder="Enter patient name"
                    style={{ width: '100%' }}
                />
            </div>

            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Doctor</label>
                <select
                    name="doctorName"
                    value={formData.doctorName}
                    onChange={handleChange}
                    required
                    style={{ width: '100%' }}
                >
                    <option value="">Select a doctor</option>
                    {doctorsList.map(doc => (
                        <option key={doc.id} value={doc.name}>{doc.name} - {doc.specialization}</option>
                    ))}
                </select>
            </div>

            <div className="grid gap-md" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <div className="form-group">
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Date</label>
                    <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        style={{ width: '100%' }}
                    />
                </div>
                <div className="form-group">
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Time</label>
                    <input
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        style={{ width: '100%' }}
                    />
                </div>
            </div>

            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Visit Type</label>
                <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    style={{ width: '100%' }}
                >
                    <option value="Consultation">Consultation</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Check-up">Check-up</option>
                    <option value="Emergency">Emergency</option>
                </select>
            </div>

            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Notes</label>
                <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Optional notes..."
                    style={{ width: '100%', resize: 'vertical' }}
                ></textarea>
            </div>

            <div className="flex justify-end gap-md" style={{ marginTop: 'var(--spacing-md)' }}>
                <button
                    type="button"
                    onClick={onCancel}
                    style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'transparent',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-main)'
                    }}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        fontWeight: 'var(--font-weight-medium)'
                    }}
                >
                    Schedule Appointment
                </button>
            </div>
        </form>
    );
};

export default AppointmentForm;
