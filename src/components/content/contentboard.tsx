import ActiveHour from "../icons/activehour";
import FollowIcon from "../icons/follow";
import PostIcon from "../icons/posts";
import viewsIcon from "../icons/views";

export default function ContentDashboard(){

      const statsData = [
        {
          id: 1,
          title: 'Reports Today',
          value: '25',
          icon: viewsIcon,
          bgColor: 'bg-orange-100/30',
          iconColor: 'text-orange-600'
        },
        {
          id: 2,
          title: 'Pending Reviews',
          value: '12',
          icon: FollowIcon,
          bgColor: 'bg-blue-100/30',
          iconColor: 'text-blue-600'
        },
        {
          id: 3,
          title: 'Actioned Reports',
          value: '40',
          icon: PostIcon,
          bgColor: 'bg-pink-100/30',
          iconColor: 'text-pink-600'
        },
        {
          id: 4,
          title: 'Reviewed Requests',
          value: '4000',
          icon: ActiveHour,
          bgColor: 'bg-teal-100/30',
          iconColor: 'text-teal-600'
        }];
    return(
        <>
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
         </>
    );
}