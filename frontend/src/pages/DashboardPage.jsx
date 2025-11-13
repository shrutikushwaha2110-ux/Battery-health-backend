import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Battery,
  Thermometer,
  Zap,
  TrendingUp,
  RefreshCw,
  Plus,
} from 'lucide-react';
import { telemetryAPI } from '../utils/api';
import { Card, Button, Badge, Alert, Spinner } from '../components/UI';
import { LiveDataTable } from '../components/LiveDataTable';
import { LiveGraph } from '../components/LiveGraph';
import { VoltageStatusTable } from '../components/VoltageStatusTable';
import { TemperatureTrendTable } from '../components/TemperatureTrendTable';

export const DashboardPage = () => {
  const [selectedCell, setSelectedCell] = useState('CELL001');
  const [cells, setCells] = useState(['CELL001', 'CELL002']);
  const [telemetryData, setTelemetryData] = useState(null);
  const [trendsData, setTrendsData] = useState(null);
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [interval, setInterval] = useState('minute');
  const [newCellId, setNewCellId] = useState('');
  const [showAddCell, setShowAddCell] = useState(false);

  // Fetch current telemetry data
  const fetchTelemetry = async () => {
    setLoading(true);
    try {
      const response = await telemetryAPI.getByCell(selectedCell, 50);
      setTelemetryData(response.data.data);
    } catch (err) {
      console.error('Failed to fetch telemetry:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch trends
  const fetchTrends = async () => {
    try {
      const response = await telemetryAPI.getTrends(selectedCell, interval);
      setTrendsData(response.data.data);
    } catch (err) {
      console.error('Failed to fetch trends:', err);
    }
  };

  // Fetch anomalies
  const fetchAnomalies = async () => {
    try {
      const response = await telemetryAPI.getAnomalies(selectedCell, 24);
      setAnomalies(response.data.anomalies || []);
    } catch (err) {
      console.error('Failed to fetch anomalies:', err);
    }
  };

  // Initial load and polling
  useEffect(() => {
    fetchTelemetry();
    fetchTrends();
    fetchAnomalies();

    const interval = setInterval(() => {
      fetchTelemetry();
      fetchTrends();
      fetchAnomalies();
    }, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, [selectedCell]);

  // Update trends when interval changes
  useEffect(() => {
    if (trendsData) {
      fetchTrends();
    }
  }, [interval]);

  const handleAddCell = () => {
    if (newCellId.trim() && !cells.includes(newCellId)) {
      setCells([...cells, newCellId]);
      setSelectedCell(newCellId);
      setNewCellId('');
      setShowAddCell(false);
    }
  };

  // Get latest telemetry
  const latestData = telemetryData?.[0];

  return (
    <div className="min-h-screen bg-primary">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Battery Health Dashboard</h1>
              <p className="text-slate-400 mt-1">Real-time monitoring and analysis</p>
            </div>
            <Button
              onClick={() => {
                fetchTelemetry();
                fetchTrends();
                fetchAnomalies();
              }}
              variant="secondary"
              className="mt-4 sm:mt-0 flex items-center space-x-2"
            >
              <RefreshCw size={18} />
              <span>Refresh</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Cell Selector */}
        <Card className="mb-8">
          <div className="flex flex-wrap gap-3 items-center">
            {cells.map(cell => (
              <button
                key={cell}
                onClick={() => setSelectedCell(cell)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCell === cell
                    ? 'bg-accent text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cell}
              </button>
            ))}
            {showAddCell ? (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCellId}
                  onChange={(e) => setNewCellId(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCell()}
                  placeholder="CELL###"
                  className="px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <Button onClick={handleAddCell} size="sm">Add</Button>
              </div>
            ) : (
              <button
                onClick={() => setShowAddCell(true)}
                className="px-3 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <Plus size={20} />
              </button>
            )}
          </div>
        </Card>

        {/* Real-time Stats */}
        {loading && !latestData ? (
          <div className="flex justify-center py-12">
            <Spinner />
          </div>
        ) : latestData ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Voltage</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {latestData.voltage?.toFixed(2) || 'N/A'} V
                    </p>
                  </div>
                  <Battery className="text-blue-400" size={32} />
                </div>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <Badge variant={latestData.voltage < 2.8 ? 'danger' : 'success'}>
                    {latestData.voltage < 2.8 ? 'Low Voltage' : 'Normal'}
                  </Badge>
                </div>
              </Card>

              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Temperature</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {latestData.temperature?.toFixed(1) || 'N/A'} °C
                    </p>
                  </div>
                  <Thermometer className="text-orange-400" size={32} />
                </div>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <Badge variant={latestData.temperature > 50 ? 'danger' : 'success'}>
                    {latestData.temperature > 50 ? 'High Temp' : 'Normal'}
                  </Badge>
                </div>
              </Card>

              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Charge Cycles</p>
                    <p className="text-3xl font-bold text-white mt-2">
                      {latestData.chargeCycles || 0}
                    </p>
                  </div>
                  <Zap className="text-yellow-400" size={32} />
                </div>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <Badge variant={latestData.chargeCycles > 1000 ? 'warning' : 'success'}>
                    {latestData.chargeCycles > 1000 ? 'High Cycles' : 'Normal'}
                  </Badge>
                </div>
              </Card>

              <Card>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">Pack ID</p>
                    <p className="text-3xl font-bold text-white mt-2 truncate">
                      {latestData.meta?.packId || 'N/A'}
                    </p>
                  </div>
                  <TrendingUp className="text-green-400" size={32} />
                </div>
                <div className="mt-4 pt-4 border-t border-slate-600">
                  <Badge variant="info">Active</Badge>
                </div>
              </Card>
            </div>

            {/* Live Graphs with Real-time Data */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <LiveGraph
                data={telemetryData || []}
                title="Voltage Trend - Live Data"
                dataKey="voltage"
                label="Voltage (V)"
                borderColor="#3b82f6"
                backgroundColor="rgba(59, 130, 246, 0.1)"
                unit=" V"
              />

              <LiveGraph
                data={telemetryData || []}
                title="Temperature Trend - Live Data"
                dataKey="temperature"
                label="Temperature (°C)"
                borderColor="#ef4444"
                backgroundColor="rgba(239, 68, 68, 0.1)"
                unit="°C"
              />
            </div>

            {/* Live Real-Time Data Table */}
            <div className="mb-8">
              <LiveDataTable data={telemetryData || []} limit={10} />
            </div>

            {/* Voltage Status Table */}
            <div className="mb-8">
              <VoltageStatusTable data={telemetryData || []} limit={15} />
            </div>

            {/* Temperature Trend Table with Live Data */}
            <div className="mb-8">
              <TemperatureTrendTable data={telemetryData || []} limit={15} />
            </div>

            {/* Anomalies */}
            {anomalies.length > 0 && (
              <Card className="border-red-900 bg-red-950/20">
                <div className="flex items-center space-x-2 mb-4">
                  <AlertCircle className="text-red-400" size={24} />
                  <h3 className="text-lg font-semibold text-white">Recent Anomalies</h3>
                </div>
                <div className="space-y-2">
                  {anomalies.map((anomaly, idx) => (
                    <Alert
                      key={idx}
                      type="error"
                      title={`Anomaly at ${new Date(anomaly.timestamp).toLocaleTimeString()}`}
                      message={anomaly.anomalies
                        .map(a => `${a.type}: ${a.message}`)
                        .join(', ')}
                    />
                  ))}
                </div>
              </Card>
            )}

            {anomalies.length === 0 && (
              <Card className="bg-green-950/20 border-green-900">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <p className="text-green-200">No anomalies detected in the last 24 hours</p>
                </div>
              </Card>
            )}
          </>
        ) : (
          <Alert type="error" title="No Data" message="Could not load telemetry data" />
        )}
      </div>
    </div>
  );
};
