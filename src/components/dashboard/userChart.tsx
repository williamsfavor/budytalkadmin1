import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';

const AnalyticsChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      if (ctx && !chartInstance.current) {
        const gradient = ctx.createLinearGradient(30, 100, 30, 400);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0)');
        gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.2)'); // Added color at midpoint
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.5)');

        chartInstance.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['22', '23', '24', '25', '26', '27', '28'],
            datasets: [{
              label: 'Users',
              data: [50, 80, 120, 150, 200, 180, 240],
             borderColor: '#3B82F6',
            backgroundColor: gradient,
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
            scales: {
              y: {
                beginAtZero: true,
                ticks: {
                  callback: function(value: number|string) {
                    return value + 'K';
                  }
                }
              }
            },
            plugins: {
              tooltip: {
                callbacks: {
                  label: function(context: any) {
                    return context.dataset.label + ': ' + context.parsed.y + 'K';
                  }
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, []);

  return (
    
      <div className="bg-white  p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="space-x-4">
            <span className="text-gray-800">Active users</span>
            <span className="text-gray-400">New signups</span>
            <span className="text-gray-400">Posts</span>
          </div>
          <div className="flex space-x-2">
            <select className="border border-gray-400 text-gray-400 text-sm rounded-md px-3 py-2">
              <option>October</option>
            </select>
            <select className="border border-gray-400 text-gray-400 text-sm rounded-md px-3 py-2">
              <option>2024</option>
            </select>
          </div>
        </div>
        <canvas ref={chartRef} className="w-full h-64"></canvas>
        <div className="mt-2 text-center text-gray-700">
          <span className="font-bold">days</span>
        </div>
    </div>
  );
};

export default AnalyticsChart;
