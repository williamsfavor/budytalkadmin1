import PostsTable from "@/components/posts/poststable";
import CustomInput from "@/components/ui/inputComp";
import PaginationComponent from "@/components/ui/pagination";
import  TableSkeleton from "@/components/ui/tableSkeleton";
import { fetchPosts, setSearchValue } from "@/store/posts/posts";
import type { AppDispatch, RootState } from "@/store/store";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";



export default function AllPosts(){

    const dispatch = useDispatch<AppDispatch>();

    const [search, setSearch] = useState('');

    const {pagination,postsLoadingData} = useSelector((state:RootState)=>state.posts);


    function fetchAllPosts(page:number){
      dispatch(fetchPosts({page:page}))
    }

    useEffect(()=>{
      dispatch(setSearchValue(search));
    },[search])

    return (

        <div className="w-full h-auto bg-white px-6 py-7 shadow-[var(--shadow-lg-up)] min-h-[20vh] rounded-[8px]">
        <div className="w-full flex justify-between items-center">
          {/* search */}
          <div className="w-[45%] flex items-center gap-4 justify-between">
              {/* heading */}
        

          {/* input */}
            <div className="w-[80%]">
              <CustomInput
                parentStyle={true}
                customStyle="h-[30px] w-full border-gray-300"
                placeholder="search"
                inputType="search"
                iconPosition="left"
                value={search}
                onChange={(e)=>setSearch(e.target.value)}
                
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
                  <select className="border border-gray-300 px-4 pr-8 py-1 appearance-none">
                  <option>Status</option>
                  {/* Add more options as needed */}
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
        {/* users table */}
        <div className="mt-8 px-5">
          {
            postsLoadingData ? <TableSkeleton header={6}/>:
          <PostsTable></PostsTable>
          }
        </div>
        {/* pagination */}
        <div className="py-4">
          <PaginationComponent
          page={pagination?.page||1}
          limit={pagination?.limit||10}
          total={pagination?.total||1}
          totalPages={pagination?.totalPages||1}
          isLoading={postsLoadingData}
          onPageChange={fetchAllPosts}

          ></PaginationComponent>
        </div>
         
        </div>
    ); 
}