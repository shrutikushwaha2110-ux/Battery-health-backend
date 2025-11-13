import React, { useState, useEffect } from 'react';
import { LineChart } from './Charts';
import { Card } from './UI';
import { RefreshCw, Activity } from 'lucide-react';
import '../styles/dashboard-components.css';

export const LiveGraph = ({ 
  data = [], 
  title = 'Live Graph', 
  dataKey = 'voltage',
  label = 'Value',
  borderColor = '#3b82f6',
  backgroundColor = 'rgba(59, 130, 246, 0.1)',
  unit = '',
  maxDataPoints = 50,
  refreshInterval = 5000
}) => {
  const [displayData, setDisplayData] = useState([]);
  const [isLive, setIsLive] = useState(true);
  const [latestValue, setLatestValue] = useState(null);

  useEffect(() => {
    if (!isLive) return;

    // Get last N data points for display
    const recentData = [...data]
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
      .slice(-maxDataPoints);

    setDisplayData(recentData);

    if (recentData.length > 0) {
      const lastItem = recentData[recentData.length - 1];
      setLatestValue(lastItem[dataKey]);
    }
  }, [data, dataKey, isLive, maxDataPoints]);

  const chartData = {
    labels: displayData.map((_, i) => i),
    datasets: [
      {
        label: label,
        data: displayData.map(d => d[dataKey] || 0),
        borderColor: borderColor,
        backgroundColor: backgroundColor,
        tension: 0.4,
        fill: true,
        pointRadius: 2,
        pointHoverRadius: 5,
        pointBackgroundColor: borderColor,
      },
    ],
  };

  return (
    <Card>
      <div className="live-graph-header">
        <div className="live-graph-title-section">
          <Activity className="live-graph-icon" />
          <h3 className="live-graph-title">{title}</h3>
          {isLive && (
            <div className="live-indicator">
              <div className="live-badge"></div>
              <span className="live-badge-text">LIVE</span>
            </div>
          )}
        </div>
        <div className="live-graph-controls">
          {latestValue !== null && (
            <div className="latest-value-display">
              <p className="latest-value-label">Latest Value</p>
              <p className="latest-value">
                {latestValue.toFixed(2)}{unit}
              </p>
            </div>
          )}
          <button
            onClick={() => setIsLive(!isLive)}
            className={`pause-play-button ${isLive ? 'spin' : ''}`}
            title={isLive ? 'Pause' : 'Resume'}
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      <div className="chart-container">
        <LineChart data={chartData} />
      </div>

      <div className="live-graph-stats">
        <div className="stat-item">
          <p className="stat-label">Data Points</p>
          <p className="stat-value">{displayData.length}</p>
        </div>
        <div className="stat-item">
          <p className="stat-label">Min Value</p>
          <p className="stat-value blue">
            {displayData.length > 0 
              ? Math.min(...displayData.map(d => d[dataKey] || Infinity)).toFixed(2)
              : 'N/A'}
            {unit}
          </p>
        </div>
        <div className="stat-item">
          <p className="stat-label">Max Value</p>
          <p className="stat-value orange">
            {displayData.length > 0 
              ? Math.max(...displayData.map(d => d[dataKey] || -Infinity)).toFixed(2)
              : 'N/A'}
            {unit}
          </p>
        </div>
      </div>
    </Card>
  );
};
