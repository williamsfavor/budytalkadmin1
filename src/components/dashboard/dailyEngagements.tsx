import React from 'react';
import { FileText, ThumbsUp, MessageCircle, SendHorizonal} from 'lucide-react';

const DailyEngagements: React.FC = () => {
  const stats = [
    { title: 'Total Posts', value: 1986, change: -1.43, icon: FileText },
    { title: 'Total Likes', value: 890543, change: -3.56, icon: ThumbsUp },
    { title: 'Total Comments', value: 1234780, change: 0.94, icon: MessageCircle },
    { title: 'Total Shares', value: 432097, change: -0.20, icon:SendHorizonal  },
  ];

  return (
    
      <div className="bg-white w-full px-12 p-4">
        <div className="flex justify-between items-center mb-6 ">
          <h2 className="font-semibold text-gray-700">Daily Engagements & Activities</h2>
          <span className='text-gray-500'>September 24, 2024</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.title} className="bg-white p-4 rounded-lg shadow-[var(--shadow-lg-up)] border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-500 text-sm flex w-full justify-between items-center">
                  <p>
                    {stat.title}
                    </p>
                   <span>
                  <stat.icon className="w-4 h-4 mr-2" />
                    </span> 
                </span>
              </div>
              <div className="text-2xl font-bold text-gray-700">{stat.value.toLocaleString()}</div>
              <div className={`text-sm ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stat.change >= 0 ? `+${stat.change}%` : `${stat.change}%`}
              </div>
            </div>
          ))}
        </div>
      </div>
 
  );
};

export default DailyEngagements;
