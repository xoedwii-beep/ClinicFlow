export const dashboardStats = {
    appointmentsToday: 42,
    patientsInQueue: 12,
    doctorsAvailable: 8,
    completedConsultations: 28,
};

export const operationsData = [
    { time: '08:00', patients: 4, appointments: 6 },
    { time: '09:00', patients: 12, appointments: 15 },
    { time: '10:00', patients: 18, appointments: 20 },
    { time: '11:00', patients: 15, appointments: 18 },
    { time: '12:00', patients: 8, appointments: 10 },
    { time: '13:00', patients: 6, appointments: 8 },
    { time: '14:00', patients: 14, appointments: 16 },
    { time: '15:00', patients: 20, appointments: 22 },
    { time: '16:00', patients: 16, appointments: 18 },
    { time: '17:00', patients: 10, appointments: 12 },
    { time: '18:00', patients: 5, appointments: 6 },
];

export const appointmentsList = [
    { id: 1, patientName: 'John Doe', doctorName: 'Dr. Sarah Wilson', date: '2026-01-30', time: '09:00', type: 'Consultation', status: 'Scheduled' },
    { id: 2, patientName: 'Jane Smith', doctorName: 'Dr. Michael Chen', date: '2026-01-30', time: '10:30', type: 'Follow-up', status: 'In Progress' },
    { id: 3, patientName: 'Robert Johnson', doctorName: 'Dr. Emily Brooks', date: '2026-01-30', time: '11:00', type: 'Consultation', status: 'Completed' },
    { id: 4, patientName: 'Emily Davis', doctorName: 'Dr. Sarah Wilson', date: '2026-01-30', time: '14:00', type: 'Check-up', status: 'Scheduled' },
    { id: 5, patientName: 'Michael Brown', doctorName: 'Dr. James Wilson', date: '2026-01-31', time: '09:00', type: 'Consultation', status: 'Scheduled' },
    { id: 6, patientName: 'Sarah Miller', doctorName: 'Dr. Emily Brooks', date: '2026-01-31', time: '10:00', type: 'Follow-up', status: 'Scheduled' },
];

export const doctorsList = [
    { id: 1, name: 'Dr. Sarah Wilson', specialization: 'Cardiologist', status: 'Available' },
    { id: 2, name: 'Dr. Michael Chen', specialization: 'Dermatologist', status: 'Busy' },
    { id: 3, name: 'Dr. Emily Brooks', specialization: 'Pediatrician', status: 'Off-duty' },
];

export const queueList = [
    { token: 'A-101', patientName: 'John Doe', doctorName: 'Dr. Sarah Wilson', status: 'In Consultation', estimatedWait: '0 min' },
    { token: 'A-102', patientName: 'Jane Smith', doctorName: 'Dr. Michael Chen', status: 'Waiting', estimatedWait: '10 min' },
    { token: 'A-103', patientName: 'Robert Johnson', doctorName: 'Dr. Sarah Wilson', status: 'Waiting', estimatedWait: '25 min' },
    { token: 'B-101', patientName: 'Emily Davis', doctorName: 'Dr. Sarah Wilson', status: 'Waiting', estimatedWait: '40 min' },
    { token: 'B-102', patientName: 'Michael Brown', doctorName: 'Dr. Michael Chen', status: 'Waiting', estimatedWait: '55 min' },
];

export const patientsList = [
    { id: 1, name: 'John Doe', age: 34, gender: 'Male', contact: '555-0123', lastVisit: '2026-01-30', condition: 'Regular Checkup' },
    { id: 2, name: 'Jane Smith', age: 28, gender: 'Female', contact: '555-0124', lastVisit: '2026-01-28', condition: 'Flu Symptoms' },
    { id: 3, name: 'Robert Johnson', age: 45, gender: 'Male', contact: '555-0125', lastVisit: '2026-01-15', condition: 'Hypertension' },
    { id: 4, name: 'Emily Davis', age: 30, gender: 'Female', contact: '555-0126', lastVisit: '2025-12-20', condition: 'Migraine' },
    { id: 5, name: 'Michael Brown', age: 52, gender: 'Male', contact: '555-0127', lastVisit: '2025-11-12', condition: 'Diabetes' },
];
