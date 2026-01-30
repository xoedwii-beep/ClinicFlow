import React from 'react';
import TokenCard from './TokenCard';

const QueueDisplay = ({ queue }) => {
    const currentPatients = queue.filter(q => q.status === 'In Consultation');
    const waitingPatients = queue.filter(q => q.status === 'Waiting');

    return (
        <div className="queue-display">
            <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Currently Consulting</h3>
                <div className="grid gap-md" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                    {currentPatients.map(patient => (
                        <TokenCard key={patient.token} {...patient} isCurrent={true} />
                    ))}
                    {currentPatients.length === 0 && (
                        <div className="card text-muted">No consultations in progress.</div>
                    )}
                </div>
            </div>

            <div>
                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Up Next</h3>
                <div className="grid gap-md" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                    {waitingPatients.map(patient => (
                        <TokenCard key={patient.token} {...patient} isCurrent={false} />
                    ))}
                    {waitingPatients.length === 0 && (
                        <div className="card text-muted">Queue is empty.</div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default QueueDisplay;
