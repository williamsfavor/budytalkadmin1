import PaginationComponent from "@/components/ui/pagination";
import UserTable from "@/components/users/userstable";
import CustomInput from "@/components/ui/inputComp";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, usersSetStatusFilter } from "@/store/users/userState";
import type { AppDispatch, RootState } from "@/store/store";
import { useState, useEffect } from "react";
import TableSkeleton from "@/components/ui/tableSkeleton";

export default function AllUsersTab(){

    const dispatch = useDispatch<AppDispatch>();
    const { pagination,usersLoadingData } = useSelector((state:RootState)=>state.users);
        const [search, setSearch] = useState('');
    
      useEffect(()=>{
            dispatch(usersSetStatusFilter('All'));
        },[])
    async function fetchAllUsers(page:number){
      await dispatch(fetchUsers(page));
    }
    return (
        <div className="w-full h-auto bg-white px-6 py-7 shadow-[var(--shadow-lg-up)] min-h-[20vh] rounded-[8px]">
          
        {/* users table */}
        <div className="w-full flex justify-between items-center">
            {/* search */}
            <div className="w-[45%] flex items-center gap-4 justify-between">
                {/* heading */}
              {/* <h1 className="font-md text-2xl text-gray-600 font-bold">
                Users List
              </h1> */}

            {/* input */}
              <div className="w-[80%]">
                <CustomInput
                  parentStyle={true}
                  value={search}
                  onChange={(e)=>setSearch(e.target.value)}
                  customStyle="h-[30px] w-full border-gray-300"
                  placeholder="search"
                  inputType="search"
                  iconPosition="left"
                ></CustomInput>
              </div>
            </div>

            {/* filter */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-bold">Filter By</span>
              <div className="flex text-sm text-gray-500">

                <div className="relative">
                    <select className="border border-gray-300  px-5 py-1 appearance-none pr-8">
                    <option>Date</option>
                    {/* Add more options as needed */}
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>
                <div className="relative flex items-center">
                    <select onChange={(e)=>dispatch(usersSetStatusFilter(e.target.value))}  className="border border-gray-300 px-4 pr-8 py-1 appearance-none">
                    <option value="All">All</option>
                    <option value="Active" >Active</option>
                    <option value="Reported">Reported</option>

                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>

                <button className="flex items-center text-red-500 border border-gray-300 hover:text-red-700 font-semibold  text-sm px-3 py-1">
                    <RotateCcw className="mr-1" size={16} />
                    Reset Filter
                </button>
              </div>

            </div>
          </div>
          {
            usersLoadingData?<TableSkeleton header={6}></TableSkeleton>:
          <UserTable></UserTable>
          }
      
        {/* pagination */}
        <div className="py-4">
          <PaginationComponent
           page={pagination?.page||1}
          limit={pagination?.limit||10}
          total={pagination?.total||1}
          totalPages={pagination?.totalPages||1}
          isLoading={usersLoadingData}
          onPageChange={fetchAllUsers}
          ></PaginationComponent>
        </div>
      </div>
    );
}