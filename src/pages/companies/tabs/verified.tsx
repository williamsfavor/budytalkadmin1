import CompaniesTable from "@/components/companies/companiestable";
import CustomInput from "@/components/ui/inputComp";
import PaginationComponent from "@/components/ui/pagination";
import { setStatusFilter } from "@/store/companies/companies";
import type { AppDispatch, RootState } from "@/store/store";
import { ChevronDown, RotateCcw } from "lucide-react";
import { useEffect,useState } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function VerifiedCompanies(){

    const dispatch = useDispatch<AppDispatch>();
    const { filtersOn } = useSelector((state:RootState)=>state.companies);
        const [search, setSearch] = useState('');

  
      useEffect(()=>{
            dispatch(setStatusFilter('All'));
        },[])
    return(
        <div className="w-full h-auto bg-white px-6 py-7 shadow-[var(--shadow-lg-up)] min-h-[20vh] rounded-[8px]">
          <div className="w-full flex justify-between items-center">
            {/* search */}
            <div className="w-[45%] flex items-center gap-4 justify-between">
                {/* heading */}
            
                
        
              <div className="w-[80%]">
                <CustomInput
                  parentStyle={true}
                  value={search}
                  onChange={(e)=>setSearch(e.target.value)}
                  customStyle="h-[30px] w-full border-gray-300"
                  placeholder="searching by name, industry, or location"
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
                    <select onChange={(e)=>dispatch(setStatusFilter(e.target.value))} className="border border-gray-300 px-4 pr-8 py-1 appearance-none">
                      <option value="All">All</option>
                      <option value="Active">Active</option>
                      <option value="Reported">Reported</option>
                   
                    </select>
                    <ChevronDown
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                    size={16}
                    />
                </div>

                <button onClick={()=>dispatch(setStatusFilter('All'))} className={`flex items-center ${filtersOn?'text-gray-400':'text-red-500'}  border border-gray-300 hover:text-red-700 font-semibold  text-sm px-3 py-1`}>
                    <RotateCcw className="mr-1" size={16} />
                    Reset Filter
                </button>
              </div>

            </div>
          </div>
          {/* users table */}
          <div className="mt-8 px-5">
            <CompaniesTable></CompaniesTable>
          </div>
          {/* pagination */}
          <div className="py-4">
            <PaginationComponent
              total={100}
              page={1}
              limit={10}
              totalPages={10}
              isLoading={false}
              onPageChange={(page) => console.log('Page changed to:', page)}
            />
          </div>
           
          </div>
    );
}


