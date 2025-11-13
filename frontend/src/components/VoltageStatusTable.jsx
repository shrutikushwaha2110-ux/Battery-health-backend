import React from 'react';
import { TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, Badge } from './UI';
import '../styles/dashboard-components.css';

export const VoltageStatusTable = ({ data = [], limit = 15 }) => {
  // Sort by most recent first
  const sortedData = [...data]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);

  if (sortedData.length === 0) {
    return (
      <Card>
        <div className="text-center py-8 text-slate-400">
          <p>No voltage data available</p>
        </div>
      </Card>
    );
  }

  // Calculate statistics
  const voltages = sortedData.map(d => d.voltage || 0);
  const avgVoltage = (voltages.reduce((a, b) => a + b, 0) / voltages.length).toFixed(2);
  const minVoltage = Math.min(...voltages).toFixed(2);
  const maxVoltage = Math.max(...voltages).toFixed(2);
  const dropCount = voltages.filter(v => v < 2.8).length;

  return (
    <Card>
      <div style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#ffffff', marginBottom: '16px' }}>Voltage Status & Analysis</h3>
        
        {/* Statistics Cards */}
        <div className="voltage-stats-cards">
          <div className="stat-card">
            <p className="stat-card-label">Average</p>
            <p className="stat-card-value">{avgVoltage}V</p>
          </div>
          <div className="stat-card">
            <p className="stat-card-label">Min</p>
            <p className="stat-card-value">{minVoltage}V</p>
          </div>
          <div className="stat-card">
            <p className="stat-card-label">Max</p>
            <p className="stat-card-value">{maxVoltage}V</p>
          </div>
          <div className="stat-card warning">
            <p className="stat-card-label">Drops</p>
            <p className="stat-card-value">{dropCount}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="live-data-table-container">
        <table className="voltage-table">
          <thead className="voltage-table-header">
            <tr>
              <th>Time</th>
              <th>Voltage</th>
              <th>Status</th>
              <th>Health</th>
              <th>Alert</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item, idx) => {
              const voltage = item.voltage || 0;
              const isLowVoltage = voltage < 2.8;
              const isCritical = voltage < 2.5;
              
              return (
                <tr 
                  key={idx} 
                  className="voltage-table-row"
                >
                  <td style={{ fontFamily: "'Courier New', monospace", fontSize: '12px' }}>
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </td>
                  <td className={`voltage-value ${isCritical ? 'drop' : isLowVoltage ? 'drop' : 'balanced'}`} style={{ fontSize: '18px' }}>
                    {voltage.toFixed(2)}V
                  </td>
                  <td>
                    <div className="voltage-status">
                      {isLowVoltage ? (
                        <>
                          <TrendingDown className="status-icon icon-down" size={16} />
                          <span style={{ color: '#ef4444' }}>Voltage Drop</span>
                        </>
                      ) : (
                        <>
                          <TrendingUp className="status-icon icon-up" size={16} />
                          <span style={{ color: '#22c55e' }}>Balanced</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td>
                    {isCritical ? (
                      <Badge variant="danger">Critical</Badge>
                    ) : isLowVoltage ? (
                      <Badge variant="warning">Low</Badge>
                    ) : (
                      <Badge variant="success">Good</Badge>
                    )}
                  </td>
                  <td>
                    {isCritical ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#dc2626' }}>
                        <AlertTriangle size={16} />
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>CRITICAL</span>
                      </div>
                    ) : isLowVoltage ? (
                      <Badge variant="warning">Warning</Badge>
                    ) : (
                      <Badge variant="success">Normal</Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Legend */}
      <div className="voltage-legend">
        <p style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>VOLTAGE THRESHOLDS:</p>
        <div className="voltage-legend-grid">
          <div className="legend-item">
            <div className="legend-color green"></div>
            <span>&gt; 2.8V (Balanced)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color red"></div>
            <span>2.5-2.8V (Drop)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color dark-red"></div>
            <span>&lt; 2.5V (Critical)</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
