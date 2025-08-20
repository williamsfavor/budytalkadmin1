import React, { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/store/store';
import { changeStatsTab } from '@/store/ui/uistate';

const SocialMetrics: React.FC = () => {
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<Chart | null>(null);

    const links = [
        {name:'Likes',active:true,indx:1},
        {name:'Comments',active:false,indx:2},
        {name:'Shares',active:false,indx:3},
    ];

    const dispatch = useDispatch<AppDispatch>();
    const {dashStatsCurrentTab} = useSelector((state:RootState)=>state.ui);




    useEffect(() => {
        if (chartRef.current) {
            const ctx = chartRef.current.getContext('2d');
            if (ctx && !chartInstance.current) {
                chartInstance.current = new Chart(ctx, {
                    type: 'bar',
                    data: {
                        labels: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                        datasets: [
                            {
                                label: 'Likes',
                                data: [446, 285, 382, 368, 413, 432],
                                backgroundColor: (context: any) => {
                                    const value = context.raw;
                                    return value < 300 ? '#2CDDC7' : '#59A7FF';
                                },
                                borderColor: 'rgba(59, 130, 246, 1)',
                                borderWidth: 1,
                                borderRadius: 10, // Rounded edges
                                barPercentage: 0.62, // Adjust bar width
                                categoryPercentage: 0.7, // Adjust category spacing
                            }
                        ]
                    },
                    options: {
                        scales: {
                            x: {
                                title: {
                                    display: false,
                                },
                                grid: {
                                    display: false // Hide x-axis grid lines
                                }
                            },
                            y: {
                                display:false,
                                beginAtZero: true,
                                ticks: {
                                    callback: function(value: number | string) {
                                        return value;
                                    },
                                    stepSize: 100, // More granular steps
                                },
                                grid: {
                                    display: false,
                                    color: 'rgba(0, 0, 0, 0.1)' // Light grid lines
                                }
                            }
                        },
                        plugins: {
                            legend: {
                                display: false
                            },
                            tooltip: {
                                callbacks: {
                                    label: function(context: any) {
                                        return context.dataset.label + ': ' + context.parsed.y;
                                    }
                                }
                            }
                        },
                        maintainAspectRatio: false // Allow custom height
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
            <div className="flex gap-5 items-center mb-4 text-gray-400 ">
                {
                links.map((item)=>(

                    <span key={item.name} onClick={()=>dispatch(changeStatsTab(item.indx))} className={`${dashStatsCurrentTab == item.indx?'text-gray-800':''} cursor-pointer`}>{item.name}</span>
                ))
                }
            
            </div>
            
            <div className="relative h-80">
                <canvas ref={chartRef} className="w-full h-full"></canvas>
            </div>
        </div>
    );
};

export default SocialMetrics;
