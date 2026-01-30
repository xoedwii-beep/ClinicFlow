import React from 'react';
import { Calendar, Users, Stethoscope, CheckCircle } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import OperationsChart from '../components/dashboard/OperationsChart';
import { dashboardStats, operationsData } from '../data/mockData';

const Dashboard = () => {
    return (
        <div className="dashboard-page">
            <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: 'var(--spacing-xl)' }}>
                <StatCard
                    title="Appointments Today"
                    value={dashboardStats.appointmentsToday}
                    icon={Calendar}
                    trend="up"
                    trendValue="12%"
                    color="blue"
                />
                <StatCard
                    title="Patients in Queue"
                    value={dashboardStats.patientsInQueue}
                    icon={Users}
                    trend="down"
                    trendValue="5%"
                    color="amber"
                />
                <StatCard
                    title="Doctors Available"
                    value={dashboardStats.doctorsAvailable}
                    icon={Stethoscope}
                    color="green"
                />
                <StatCard
                    title="Completed Consultations"
                    value={dashboardStats.completedConsultations}
                    icon={CheckCircle}
                    trend="up"
                    trendValue="8%"
                    color="red" // Or purple/slate, but sticking to map
                />
            </div>

            <div className="grid gap-lg" style={{ gridTemplateColumns: '2fr 1fr' }}>
                <div style={{ minWidth: '0' }}> {/* MinWidth 0 fixes grid overflow issues with charts */}
                    <OperationsChart data={operationsData} />
                </div>

                {/* Placeholder for future specific widget like 'Upcoming Appointments' or 'Doctors List' */}
                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Recent Activity</h3>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                        {[1, 2, 3, 4, 5].map((i) => (
                            <li key={i} className="flex items-center justify-between" style={{ paddingBottom: 'var(--spacing-sm)', borderBottom: '1px solid var(--color-border)' }}>
                                <div className="flex items-center gap-md">
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)' }}></div>
                                    <span style={{ fontSize: 'var(--font-size-sm)' }}>New appointment scheduled</span>
                                </div>
                                <span className="text-muted" style={{ fontSize: '12px' }}>10m ago</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
