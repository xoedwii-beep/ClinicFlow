import React from 'react';
import { User, Clock } from 'lucide-react';

const TokenCard = ({ token, patientName, doctorName, status, estimatedWait, isCurrent }) => {
    return (
        <div className={`card ${isCurrent ? 'current-token' : ''}`} style={{
            borderLeft: isCurrent ? '4px solid var(--color-success)' : '4px solid var(--color-primary)',
            backgroundColor: isCurrent ? 'var(--color-success-light)' : 'var(--color-bg-card)',
            transition: 'transform 0.2s',
            cursor: 'pointer'
        }}>
            <div className="flex justify-between items-start" style={{ marginBottom: 'var(--spacing-md)' }}>
                <div>
                    <span className="text-muted" style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>Token</span>
                    <h3 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--color-text-main)' }}>{token}</h3>
                </div>
                {isCurrent && (
                    <span className="badge" style={{ backgroundColor: 'var(--color-success)', color: 'white', padding: '4px 8px', borderRadius: 'var(--radius-sm)', fontSize: '11px' }}>
                        Current
                    </span>
                )}
            </div>

            <div style={{ marginBottom: 'var(--spacing-md)' }}>
                <h4 style={{ margin: 0, fontSize: 'var(--font-size-base)' }}>{patientName}</h4>
                <p className="text-muted" style={{ fontSize: '13px' }}>{doctorName}</p>
            </div>

            <div className="flex justify-between items-center" style={{ fontSize: '13px', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: 'var(--spacing-sm)' }}>
                <span className={isCurrent ? 'text-success' : 'text-primary'} style={{ fontWeight: 'bold' }}>
                    {status}
                </span>
                <span className="text-muted flex items-center gap-xs">
                    <Clock size={14} style={{ marginRight: '4px' }} /> {estimatedWait}
                </span>
            </div>

            <style>{`
        .current-token:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
      `}</style>
        </div>
    );
};

export default TokenCard;
