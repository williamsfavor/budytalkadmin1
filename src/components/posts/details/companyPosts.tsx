
const CompanyPosts = () => {
    const posts = [
      { id: 1, title: 'Technology behind the Blockchain', project: 'Project #1', image: 'https://via.placeholder.com/100' },
      { id: 2, title: 'Technology behind the Blockchain', project: 'Project #1', image: 'https://via.placeholder.com/100' },
      { id: 3, title: 'Greatest way to a good Economy', project: 'Project #2', image: 'https://via.placeholder.com/100' },
      { id: 4, title: 'Greatest way to a good Economy', project: 'Project #2', image: 'https://via.placeholder.com/100' },
      { id: 5, title: 'Most essential tips for Burnout', project: 'Project #3', image: 'https://via.placeholder.com/100' },
      { id: 6, title: 'Most essential tips for Burnout', project: 'Project #3', image: 'https://via.placeholder.com/100' },
    ];
  
    return (
      <div className="bg-white shadow-[var(--shadow-lg-up)] rounded-[8px] h-auto p-6 px-8">
        <h2 className="text-2xl font-semibold text-primary2 mb-2">Company posts</h2>
        <p className="text-gray-500 text-sm mb-6">
          Here you can find more details about user's posts. Keep your user engaged by providing meaningful information.
        </p>
  
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 pr-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg flex gap-3 items-center shadow-[var(--shadow-lg-up)] p-4">
              <div className="w-[80px] h-[80px] bg-gray-200 rounded-md">
                  <img src={post.image} alt={post.id.toString()} className="w-16 h-16 mb-2 rounded" />
              </div>
              <div>
  
                  <h3 className="text-primary2 font-medium">{post.title}</h3>
                  <span className="flex items-center gap-1.5 text-sm">
  
                      <p className="text-gray-500">{post.project}</p>
                      <span className="w-[4px] h-[4px] bg-gray-500 rounded-full"></span>
                      <a href="#" className="text-blue-600 underline  inline-block">See post details</a>
                      
                  </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center mt-6 text-gray-500 text-sm">
          <span>Showing 1-6 of 1,253</span>
          <div className="flex space-x-2">
            <button className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center hover:bg-gray-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  };
  
  export default CompanyPosts;