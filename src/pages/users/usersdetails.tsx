import ProfileGeninfo from "@/components/users/details/generalstats";
import ProfileStats from "@/components/users/details/profilestats";
import UserPosts from "@/components/users/details/userposts";
import { useEffect } from "react";
// import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleUser } from "@/store/users/userManager";
import type { AppDispatch, RootState } from "@/store/store";
import ProfileStatsSkeleton from "@/components/ui/profileStatsSkeleton";

const UserDetailsPage = () => {

  
    const queryParams = new URLSearchParams(window.location.search);
    const user = queryParams.get("user"); // Extract 'user' parameter from the query string
    const dispatch = useDispatch<AppDispatch>();
    const { userDetails,loadingUserDetails } = useSelector((state:RootState)=>state.userManager);

    useEffect(() => {
      if (user) {
        dispatch(fetchSingleUser(user)); // Dispatch action to fetch user by ID
      }
    }, [user, dispatch]);
    return (
     
      <div className="space-y-6">
        <div className="flex flex-col bg-white min-h-screen gap-6 p-4 shadow-[var(--shadow-lg-up)] rounded-[8px]">
          <div className="flex gap-12">
            {/* profile information/stats */}
            {
              loadingUserDetails == false?
              <ProfileStats></ProfileStats>:
              <ProfileStatsSkeleton></ProfileStatsSkeleton>
            }
            {/* general information */}
            {
            loadingUserDetails == false?
            <ProfileGeninfo></ProfileGeninfo>:
            <div className="w-[45%]  flex flex-col">
              <h1 className="text-primary2 text-2xl font-medium">General Information</h1>
              <div className="w-full h-auto flex items-center justify-around gap-4 py-4 flex-wrap ">
                {
                  Array.from({length:10},(_,n)=>n+1).map((i)=>(

                    <div key={i} className="w-[48%] loading h-[90px] rounded-[8px]">

                    </div>
                  ))
                }
              </div>
            </div>
            }
          </div>
          {/* controles */}
          <div className="flex justify-end mt-6 space-x-4 text-sm pr-4">
            <button className="bg-red-500/10 cursor-pointer hover:bg-red-500 hover:text-white  px-4 py-2 rounded-lg text-red-500">
              Suspend Account
            </button>
            <button className="bg-orange-500/10 text-orange-500 cursor-pointer hover:bg-orange-500 hover:text-white  px-4 py-2 rounded-lg">
              Warn Account
            </button>
            <button className="bg-green-500/10 text-green-500 cursor-pointer hover:bg-green-500 hover:text-white px-4 py-2 rounded-lg">
              Verify Account
            </button>
          </div>
        </div>

        <UserPosts></UserPosts>
      </div> 
    );
  };



  export default UserDetailsPage;


