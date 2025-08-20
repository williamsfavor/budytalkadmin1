import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

const EngagementDashboard = () => {
  const lineChartRef = useRef<HTMLCanvasElement | null>(null);
  const donutChartRef = useRef<HTMLCanvasElement | null>(null);
  const lineChartInstance = useRef<Chart | null>(null);
  const donutChartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    // Register all necessary Chart.js components
    Chart.register(...registerables);

    // Line Chart
    if (lineChartRef.current) {
      const ctx = lineChartRef.current.getContext('2d');
      if (lineChartInstance.current) {
        lineChartInstance.current.destroy();
      }

      lineChartInstance.current = new Chart(ctx!, {
        type: 'line',
        data: {
          labels: ['22', '23', '24', '25', '26', '27', '28'],
          datasets: [{
            label: 'Views',
            data: [75000, 120000, 135000, 140000, 220000, 200000, 240000],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#3B82F6',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#374151',
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              borderColor: '#6B7280',
              borderWidth: 1,
              cornerRadius: 8,
              displayColors: false,
              callbacks: {
                label: (context) => context.parsed.y.toLocaleString(),
              }
            }
          },
          scales: {
            x: {
              title: { display: true, text: 'Days', color: '#6B7280', font: { size: 12 } },
              grid: { display: false },
              border: { display: false },
              ticks: { color: '#6B7280' }
            },
            y: {
              beginAtZero: true,
              max: 250000,
              ticks: {
                stepSize: 50000,
                color: '#6B7280',
                callback: (value:any) => (value / 1000) + 'K'
              },
              grid: { color: 'rgba(107, 114, 128, 0.1)' },
              border: { display: false }
            }
          },
          elements: {
            point: { hoverBackgroundColor: '#3B82F6' }
          }
        }
      });
    }

    // Donut Chart
    if (donutChartRef.current) {
      const ctx = donutChartRef!.current.getContext('2d');
      if (donutChartInstance.current) {
        donutChartInstance.current.destroy();
      }

      donutChartInstance.current = new Chart(ctx!, {
        type: 'doughnut',
        data: {
          labels: ['Female', 'Men', 'Others'],
          datasets: [{
            data: [45, 35, 20],
            backgroundColor: ['#3B82F6', '#10B981', '#6B7280'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#374151',
              titleColor: '#ffffff',
              bodyColor: '#ffffff',
              borderColor: '#6B7280',
              borderWidth: 1,
              cornerRadius: 8,
              displayColors: true,
              callbacks: {
                label: (context) => `${context.label}: ${context.parsed}%`
              }
            }
          }
        }
      });
    }

    // Cleanup
    return () => {
      if (lineChartInstance.current) lineChartInstance.current.destroy();
      if (donutChartInstance.current) donutChartInstance.current.destroy();
    };
  }, []);

  return (
    <div className="bg-white p-1 h-auto mt-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-8 pl-6">Engagement Breakdown</h1>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Section - Line Chart */}
          <div className="lg:col-span-3 p-7 rounded-[8px] shadow-[var(--shadow-lg-up)]">
            <div className="flex items-center justify-between mb-6">
              <div className="flex space-x-4">
                <button className="text-gray-900 font-medium border-b-2 border-blue-500 pb-1">
                  Views
                </button>
                <button className="text-gray-500 hover:text-gray-700">
                  Likes
                </button>
              </div>
              <div className="flex space-x-2">
                <select className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 bg-white">
                  <option>October</option>
                </select>
                <select className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 bg-white">
                  <option>2024</option>
                </select>
              </div>
            </div>
            <div className="relative h-[20rem]">
              <canvas ref={lineChartRef}></canvas>
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-gray-600 text-white px-2 py-1 rounded text-xs">
                240,000
              </div>
            </div>
          </div>

          {/* Right Section - Donut Chart */}
          <div className="lg:col-span-2 p-7 rounded-[8px] shadow-[var(--shadow-lg-up)]" >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Engagement by gender</h2>
            <div className="relative h-[16rem]">
              <canvas ref={donutChartRef}></canvas>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold text-gray-900">50%</div>
                <div className="text-sm text-gray-500">Mobile</div>
              </div>
            </div>
            <div className="flex justify-center space-x-4 mt-4">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Female</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Men</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
                <span className="text-sm text-gray-600">Others</span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-end justify-end space-x-4 py-7 mt-4">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Delete Post
          </button>
          <button className="bg-orange-400 hover:bg-orange-500 text-white px-6 py-2 rounded-lg font-medium transition-colors">
            Warn User
          </button>
        </div>
      </div>
    </div>
  );
};

export default EngagementDashboard;