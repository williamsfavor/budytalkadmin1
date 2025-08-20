
const ProfileStats = () => {
    return (
        <div className="w-[50%] mx-auto">
            <div className="h-44">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 relative h-30 rounded-lg flex items-center justify-center">
                    <img
                        src="https://via.placeholder.com/100"
                        alt="Profile"
                        className="w-24 bg-gray-300 h-24 rounded-full border-5 border-white -bottom-14 absolute"
                    />
                </div>
            </div>

            <div className="text-center mt-4 px-8 flex flex-col items-center justify-center space-y-4">
                <div>
                    <h2 className="text-xl font-bold text-primary2">Adela Parkson</h2>
                    <p className="text-gray-400 text-sm">Product Designer</p>
                </div>
                <span className="inline-block w-[150px] bg-green-200 text-green-800 text-xs px-2 py-3 rounded-md mt-2">
                    Active
                </span>
                <div className="flex py-4 gap-4 w-[60%] items-center justify-between">
                    {[
                        { count: "17", label: "Posts" },
                        { count: "9.7k", label: "Buddies" },
                        { count: "274", label: "Following" },
                    ].map((item, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <p className="font-semibold text-3xl text-primary2">{item.count}</p>
                            <p className="text-gray-400 text-sm">{item.label}</p>
                        </div>
                    ))}
                </div>
                <div className="flex flex-col justify-start items-start px-6">
                    <h3 className="text-2xl font-semibold text-primary2">About</h3>
                    <p className="text-gray-600 text-left text-sm mt-2">
                        As we live, our hearts turn colder. Cause pain is what we go
                        through as we become older. We get insulted by others, lose
                        trust for those others. We get back stabbed by friends. It
                        becomes harder for us to love, even that we give them all...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ProfileStats;