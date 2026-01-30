import React, { useState } from 'react';
import DoctorCard from '../components/doctors/DoctorCard';
import { doctorsList } from '../data/mockData';
import { Plus } from 'lucide-react';
import Modal from '../components/common/Modal';
import DoctorForm from '../components/doctors/DoctorForm';

const Doctors = () => {
    const [doctors, setDoctors] = useState(doctorsList);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddDoctor = (newDoctor) => {
        const doctorWithId = {
            ...newDoctor,
            id: doctors.length + 1
        };
        setDoctors([...doctors, doctorWithId]);
        setIsModalOpen(false);
    };

    const handleStatusChange = (id, newStatus) => {
        setDoctors(doctors.map(doc =>
            doc.id === id ? { ...doc, status: newStatus } : doc
        ));
    };

    return (
        <div className="doctors-page">
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <div>
                    <h2>Medical Staff</h2>
                    <p className="text-muted">Manage doctor profiles and availability</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-sm"
                    style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '10px 16px',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'var(--font-weight-medium)'
                    }}
                >
                    <Plus size={20} />
                    Add Doctor
                </button>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Doctor"
            >
                <DoctorForm
                    onSubmit={handleAddDoctor}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>

            <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                {doctors.map(doctor => (
                    <DoctorCard
                        key={doctor.id}
                        doctor={doctor}
                        onStatusChange={handleStatusChange}
                    />
                ))}
            </div>
        </div>
    );
};

export default Doctors;
