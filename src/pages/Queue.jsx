import React, { useState } from 'react';
import QueueDisplay from '../components/queue/QueueDisplay';
import { queueList } from '../data/mockData';

const Queue = () => {
    // eslint-disable-next-line no-unused-vars
    const [queue, setQueue] = useState(queueList);

    return (
        <div className="queue-page">
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                <div>
                    <h2>Patient Queue</h2>
                    <p className="text-muted">Real-time status of patient tokens</p>
                </div>

                <div className="flex gap-md">
                    <div className="card flex flex-col items-center justify-center" style={{ padding: '10px 20px' }}>
                        <span className="text-muted" style={{ fontSize: '11px' }}>Avg Wait Time</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>12 min</span>
                    </div>
                </div>
            </div>

            <QueueDisplay queue={queue} />
        </div>
    );
};

export default Queue;
