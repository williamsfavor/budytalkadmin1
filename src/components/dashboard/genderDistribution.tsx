
import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';

const GenderDistribution: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      if (ctx && !chartInstance.current) {
        chartInstance.current = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Female', 'Men', 'Others'],
            datasets: [{
              data: [50, 30, 20],
              backgroundColor: [
                'rgba(59, 130, 246, 0.8)', // Blue for Female
                'rgba(34, 197, 94, 0.8)',  // Green for Men
                'rgba(107, 114, 128, 0.8)' // Gray for Others
              ],
              borderWidth: 1,
              borderColor: '#fff',
              
            }]
          },
          options: {
            plugins: {
              legend: {
                display: true,
                position: 'bottom',
                labels: {
                  boxWidth: 10,
                  padding: 10,
                  color: '#6b7280'
                }
              },
              tooltip: {
                callbacks: {
                  label: function(context: any) {
                    return `${context.label}: ${context.parsed}%`;
                  }
                }
              }
            },
            maintainAspectRatio: false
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
     
      <div className="bg-white p-4">
        <h2 className="text-lg font-semibold text-gray-500 mb-4">Users by gender</h2>
        <div className="relative h-64 flex items-center justify-center">
          <canvas ref={chartRef} className="w-full h-full"></canvas>
        
        </div>
      </div>

  );
};

export default GenderDistribution;