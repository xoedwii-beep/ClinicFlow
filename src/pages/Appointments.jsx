import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import AppointmentTable from '../components/appointments/AppointmentTable';
import AppointmentForm from '../components/appointments/AppointmentForm';
import Modal from '../components/common/Modal';
import { appointmentsList } from '../data/mockData';

const Appointments = () => {
    const [appointments, setAppointments] = useState(appointmentsList);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddAppointment = (newAppointment) => {
        const appointmentWithId = {
            ...newAppointment,
            id: appointments.length + 1,
            status: 'Scheduled'
        };
        setAppointments([appointmentWithId, ...appointments]);
        setIsModalOpen(false);
    };

    return (
        <div className="appointments-page">
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <div>
                    <h2>Appointment Management</h2>
                    <p className="text-muted">Manage scheduled appointments and patient visits</p>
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
                    New Appointment
                </button>
            </div>

            <AppointmentTable appointments={appointments} />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Schedule New Appointment"
            >
                <AppointmentForm
                    onSubmit={handleAddAppointment}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

export default Appointments;
