import React from 'react';
import { Thermometer, TrendingUp, AlertTriangle } from 'lucide-react';
import { Card, Badge } from './UI';
import '../styles/dashboard-components.css';

export const TemperatureTrendTable = ({ data = [], limit = 15 }) => {
  // Sort by most recent first
  const sortedData = [...data]
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, limit);

  if (sortedData.length === 0) {
    return (
      <Card>
        <div className="text-center py-8 text-slate-400">
          <p>No temperature data available</p>
        </div>
      </Card>
    );
  }

  // Calculate statistics
  const temperatures = sortedData.map(d => d.temperature || 0);
  const avgTemp = (temperatures.reduce((a, b) => a + b, 0) / temperatures.length).toFixed(1);
  const minTemp = Math.min(...temperatures).toFixed(1);
  const maxTemp = Math.max(...temperatures).toFixed(1);
  const highTempCount = temperatures.filter(t => t > 50).length;

  return (
    <Card>
      <div style={{ marginBottom: '24px' }}>
        <div className="temp-trend-header">
          <Thermometer className="temp-trend-icon" />
          <h3 className="temp-trend-title">Temperature Trend & Live Data</h3>
          <div className="temp-indicator">
            <div className="live-badge"></div>
            <span className="live-badge-text">LIVE</span>
          </div>
        </div>
        
        {/* Statistics Cards */}
        <div className="temp-stats-cards">
          <div className="temp-stat-card">
            <p className="temp-stat-label">Average</p>
            <p className="temp-stat-value">{avgTemp}°C</p>
          </div>
          <div className="temp-stat-card">
            <p className="temp-stat-label">Min</p>
            <p className="temp-stat-value">{minTemp}°C</p>
          </div>
          <div className="temp-stat-card">
            <p className="temp-stat-label">Max</p>
            <p className="temp-stat-value" style={{ color: '#f97316' }}>{maxTemp}°C</p>
          </div>
          <div className={`temp-stat-card ${highTempCount > 0 ? 'warning' : ''}`}>
            <p className="temp-stat-label">High Temp Events</p>
            <p className="temp-stat-value">{highTempCount}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="live-data-table-container">
        <table className="temp-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Temperature</th>
              <th>Trend</th>
              <th>Status</th>
              <th>Alert Level</th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((item, idx) => {
              const temp = item.temperature || 0;
              const prevTemp = sortedData[idx + 1]?.temperature || temp;
              const isIncreasing = temp > prevTemp;
              const isHighTemp = temp > 50;
              const isCritical = temp > 60;
              
              return (
                <tr 
                  key={idx} 
                  className="voltage-table-row"
                >
                  <td style={{ fontFamily: "'Courier New', monospace", fontSize: '12px' }}>
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </td>
                  <td className={`temp-value ${isCritical ? 'critical' : isHighTemp ? 'warning' : 'normal'}`}>
                    {temp.toFixed(1)}°C
                  </td>
                  <td>
                    <div className="trend-direction">
                      <TrendingUp 
                        className={`trend-icon ${isIncreasing ? 'trend-up' : 'trend-down'}`}
                        size={16}
                      />
                      <span style={{ color: isIncreasing ? '#ef4444' : '#22c55e' }}>
                        {isIncreasing ? 'Rising' : 'Falling'}
                      </span>
                    </div>
                  </td>
                  <td>
                    {isCritical ? (
                      <Badge variant="danger">Critical</Badge>
                    ) : isHighTemp ? (
                      <Badge variant="warning">High</Badge>
                    ) : (
                      <Badge variant="success">Normal</Badge>
                    )}
                  </td>
                  <td>
                    {isCritical ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#dc2626' }}>
                        <AlertTriangle size={16} />
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>CRITICAL</span>
                      </div>
                    ) : isHighTemp ? (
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
      <div className="temp-legend">
        <p style={{ fontSize: '12px', fontWeight: '600', color: '#cbd5e1' }}>TEMPERATURE THRESHOLDS:</p>
        <div className="temp-legend-grid">
          <div className="temp-legend-item">
            <div className="temp-legend-color green"></div>
            <span>&lt; 50°C (Normal)</span>
          </div>
          <div className="temp-legend-item">
            <div className="temp-legend-color orange"></div>
            <span>50-60°C (Warning)</span>
          </div>
          <div className="temp-legend-item">
            <div className="temp-legend-color red"></div>
            <span>&gt; 60°C (Critical)</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
