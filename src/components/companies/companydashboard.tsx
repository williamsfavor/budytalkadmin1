import ActiveHour from '../icons/activehour';
import PostIcon from '../icons/posts';
import FollowIcon from '../icons/follow';
import viewsIcon from '../icons/views';

const CompanyDashboard = () => {
  // Stats data array
  const statsData = [
    {
      id: 1,
      title: 'Visitors',
      value: '30,000',
      icon: viewsIcon,
      bgColor: 'bg-orange-100/30',
      iconColor: 'text-orange-600'
    },
    {
      id: 2,
      title: 'Followers',
      value: '400,000',
      icon: FollowIcon,
      bgColor: 'bg-blue-100/30',
      iconColor: 'text-blue-600'
    },
    {
      id: 3,
      title: 'Posts',
      value: '40',
      icon: PostIcon,
      bgColor: 'bg-pink-100/30',
      iconColor: 'text-pink-600'
    },
    {
      id: 4,
      title: 'Active Hours',
      value: '4000',
      icon: ActiveHour,
      bgColor: 'bg-teal-100/30',
      iconColor: 'text-teal-600'
    }];

  // Company information data array
  const companyInfo = [
    { label: 'Company Name', value: 'Tech Innovations Inc.' },
    { label: 'Department', value: 'Tech' },
    { label: 'Opened on', value: '1 Jan, 2024' },
    { label: 'Opened by', value: 'Danny Kevin' },
    { label: 'Location', value: 'Kampala, Uganda' }
  ];

  // Company admins data array
  const companyAdmins = [
    {
      id: 1,
      name: 'Danny Kevin',
      initials: 'DK',
      role: 'Super Admin',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-purple-600',
      roleColor: 'bg-green-100 text-green-700'
    },
    {
      id: 2,
      name: 'Musoke Kats',
      initials: 'MK',
      role: 'Admin',
      gradientFrom: 'from-pink-500',
      gradientTo: 'to-orange-500',
      roleColor: 'bg-blue-100 text-blue-700'
    }
  ];

  return (
    
      <div className="max-w-7xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat) => {
            const IconComponent = stat.icon;
            return (
              <div key={stat.id} className={` flex items-center space-x-4 rounded-2xl p-6  ${stat.bgColor}`}>
                <div className="flex items-center justify-between mb-4">
                   <IconComponent  />
                 
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Company Profile Section */}
        <div className="flex w-full bg-white p-3 rounded-[8px] shadow-[var(--shadow-lg-up)]">
          {/* Company Card */}
          <div className=" w-[35%] px-2 pl-0">
            <div className=" p-0 ">
              {/* Company Header Image */}
              <div className="relative mb-6">
                <div className="h-32 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-xl relative overflow-hidden">
                  {/* Tech-themed background pattern */}
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-4 left-4 w-16 h-16 border-2 border-white rounded-full opacity-50"></div>
                    <div className="absolute top-8 right-6 w-8 h-8 border border-white rounded opacity-40"></div>
                    <div className="absolute bottom-6 left-8 w-12 h-12 border border-white rounded-full opacity-30"></div>
                    <div className="absolute bottom-4 right-4 w-6 h-6 bg-white rounded opacity-60"></div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 border-4 border-white/30 rounded-full flex items-center justify-center">
                      <div className="w-12 h-12 border-2 border-white/50 rounded-full flex items-center justify-center">
                        <div className="w-6 h-6 bg-white/70 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Company Logo */}
                <div className="absolute -bottom-6 left-6">
                  <div className="w-16 h-16 bg-black rounded-full p-2 border-4 border-white shadow-lg">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-red-500 via-blue-500  to-purple-500 p-1">
                      <div className="w-full h-full bg-black rounded-full flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-0.5">
                          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            
              {/* Company Info */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xl font-bold text-gray-900">Tech Innovations Inc.</h2>
                  <span className="px-6 py-2  flex justify-center items-center bg-teal-100 text-teal-700 text-sm font-medium rounded-[8px]">
                    Active
                  </span>
                </div>
                <p className="text-gray-500 text-sm">Tech</p>
              </div>
            </div>
          </div>
        
          {/* Company Information & Admins */}
         
            <div className=" w-[65%] flex justify-center  gap-6">
            <div className='w-[2px] h-[80%] relative translate-y-[20%] bg-gray-100'></div>
           
              {/* Company Information */}
              <div className="bg-white p-4 pt-2 px-0 w-[50%]">
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-6">
                  Company Information
                </h3>
                
                <div className="space-y-4 text-sm border-l-gray-300 w-full">
                  {companyInfo.map((info) => (
                    <div className='flex justify-between' key={info.label}>
                      <p className="text-sm text-gray-500 mb-1">{info.label}</p>
                      <p className="text-gray-900 font-medium text-left ">{info.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            <div className='w-[2px] h-[80%] relative translate-y-[20%] bg-gray-100'></div>

              {/* Company Admins */}
              <div className="bg-white rounded-2xl place-content-start p-4 px-0 pt-2 w-[35%]">
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-6">
                  Company Admins
                </h3>
                
                <div className="space-y-4">
                  {companyAdmins.map((admin) => (
                    <div key={admin.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 bg-gradient-to-br ${admin.gradientFrom} ${admin.gradientTo} rounded-full flex items-center justify-center`}>
                          <span className="text-white text-[11px] font-semibold">{admin.initials}</span>
                        </div>
                        <div>
                          <p className=" text-gray-900 text-[13px]">{admin.name}</p>
                        </div>
                      </div>
                      <span className={` py-1  text-[11px] font-medium rounded-full`}>
                        {admin.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
           
          </div>
        </div>
      </div>
 
  );
};

export default CompanyDashboard;