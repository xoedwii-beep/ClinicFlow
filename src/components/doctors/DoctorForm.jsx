import React, { useState } from 'react';

const DoctorForm = ({ onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        specialization: '',
        status: 'Available'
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
        // Prepend "Dr. " if not present
        const finalData = {
            ...formData,
            name: formData.name.startsWith('Dr.') ? formData.name : `Dr. ${formData.name}`
        };
        onSubmit(finalData);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Sarah Wilson"
                    style={{ width: '100%' }}
                />
            </div>

            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Specialization</label>
                <input
                    type="text"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Cardiologist"
                    style={{ width: '100%' }}
                />
            </div>

            <div className="form-group">
                <label style={{ display: 'block', marginBottom: 'var(--spacing-xs)', fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>Initial Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    style={{ width: '100%' }}
                >
                    <option value="Available">Available</option>
                    <option value="Busy">Busy</option>
                    <option value="Off-duty">Off-duty</option>
                </select>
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
                    Add Doctor
                </button>
            </div>
        </form>
    );
};

export default DoctorForm;
