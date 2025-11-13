import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const LineChart = ({ data, options = {} }) => {
  const defaultOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          color: '#e2e8f0',
          font: { size: 12, weight: '500' },
        },
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(226, 232, 240, 0.1)' },
        ticks: { color: '#94a3b8' },
      },
      y: {
        grid: { color: 'rgba(226, 232, 240, 0.1)' },
        ticks: { color: '#94a3b8' },
      },
    },
  };

  return (
    <Line
      data={data}
      options={{ ...defaultOptions, ...options }}
    />
  );
};

export const BarChart = ({ data, options = {} }) => {
  const defaultOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 15,
          color: '#e2e8f0',
          font: { size: 12, weight: '500' },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8' },
      },
      y: {
        grid: { color: 'rgba(226, 232, 240, 0.1)' },
        ticks: { color: '#94a3b8' },
      },
    },
  };

  return (
    <Bar
      data={data}
      options={{ ...defaultOptions, ...options }}
    />
  );
};

export const DoughnutChart = ({ data, options = {} }) => {
  const defaultOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 15,
          color: '#e2e8f0',
          font: { size: 12, weight: '500' },
        },
      },
    },
  };

  return (
    <Doughnut
      data={data}
      options={{ ...defaultOptions, ...options }}
    />
  );
};
