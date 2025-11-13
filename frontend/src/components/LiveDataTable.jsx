import React from 'react';
import { TrendingDown, TrendingUp, Activity } from 'lucide-react';
import { Card, Badge } from './UI';
import '../styles/dashboard-components.css';

export const LiveDataTable = ({ data = [], limit = 10 }) => {
  // Sort by most recent first
  const sortedData = [...data].sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  ).slice(0, limit);

  if (sortedData.length === 0) {
    return (
      <Card>
        <div style={{ textAlign: 'center', padding: '32px 0' }}>
          <Activity style={{ width: '48px', height: '48px', color: '#94a3b8', margin: '0 auto 12px' }} />
          <p style={{ color: '#94a3b8' }}>No live data available</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>LIVE Real-Time Data</h3>
      <div className="live-data-table-container">
        <table className="live-data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Voltage (V)</th>
              <th>Voltage Status</th>
              <th>Temperature (°C)</th>
              <th>Charge Cycles</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item, idx) => {
              const voltage = item.voltage || 0;
              const isLowVoltage = voltage < 2.8;
              const isHighTemp = item.temperature > 50;
              
              return (
                <tr 
                  key={idx} 
                  className={`live-data-table ${idx === 0 ? 'latest' : ''}`}
                >
                  <td>
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </td>
                  <td className={`voltage-value ${isLowVoltage ? 'drop' : 'balanced'}`}>
                    {voltage.toFixed(2)}
                  </td>
                  <td>
                    <div className="voltage-status">
                      {isLowVoltage ? (
                        <>
                          <TrendingDown className="status-icon icon-down" size={16} />
                          <Badge variant="danger">Voltage Drop</Badge>
                        </>
                      ) : (
                        <>
                          <TrendingUp className="status-icon icon-up" size={16} />
                          <Badge variant="success">Balanced</Badge>
                        </>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className={`voltage-value ${isHighTemp ? 'drop' : 'balanced'}`}>
                      {item.temperature?.toFixed(1) || 'N/A'}
                    </span>
                  </td>
                  <td>
                    {item.chargeCycles || 0}
                  </td>
                  <td>
                    <Badge variant={isHighTemp ? 'warning' : 'success'}>
                      {isHighTemp ? 'Warning' : 'Normal'}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="table-legend">
        <p>🔴 Red: Voltage Drop (Below 2.8V) | 🟢 Green: Balanced Voltage</p>
      </div>
    </Card>
  );
};
