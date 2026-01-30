import React from 'react';
import OperationsChart from '../components/dashboard/OperationsChart';
import { operationsData } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Analytics = () => {
    const doctorUtilization = [
        { name: 'Dr. Sarah', patients: 15 },
        { name: 'Dr. Michael', patients: 12 },
        { name: 'Dr. Emily', patients: 8 },
        { name: 'Dr. James', patients: 10 },
    ];

    return (
        <div className="analytics-page">
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h2>Clinic Analytics</h2>
                <p className="text-muted">Performance metrics and utilization reports</p>
            </div>

            <div className="grid gap-lg" style={{ marginBottom: 'var(--spacing-xl)' }}>
                <OperationsChart data={operationsData} />
            </div>

            <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
                <div className="card" style={{ height: '400px' }}>
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Doctor Utilization</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={doctorUtilization}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip cursor={{ fill: 'transparent' }} />
                            <Bar dataKey="patients" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Key Insights</h3>
                    <ul style={{ paddingLeft: '20px' }}>
                        <li style={{ marginBottom: '10px' }}>Peak hours are between <strong>9:00 AM</strong> and <strong>11:00 AM</strong>.</li>
                        <li style={{ marginBottom: '10px' }}><strong>Dr. Sarah Wilson</strong> has the highest patient retention rate.</li>
                        <li style={{ marginBottom: '10px' }}>Average waiting time has decreased by <strong>15%</strong> this week.</li>
                        <li>Follow-up appointments constitute <strong>35%</strong> of total visits.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
