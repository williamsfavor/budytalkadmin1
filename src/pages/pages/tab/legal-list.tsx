import LegalTable from "@/components/legal/legal-table";
import CustomInput from "@/components/ui/inputComp";
import PaginationComponent from "@/components/ui/pagination";
import  TableSkeleton from "@/components/ui/tableSkeleton";
import { setSearchValue } from "@/store/legal/legal";
import type { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLegalDocuments } from "@/hooks";



export default function LegalList(){

    const dispatch = useDispatch<AppDispatch>();

    const [search, setSearch] = useState('');

    // Use the custom hook for data management
    const {
      documents,
      isFetching: legalLoadingData,
      pagination,
      fetchDocuments,
    } = useLegalDocuments();

    function fetchAllPosts(page: number){
      fetchDocuments({ page, limit: 10 });
    }

    useEffect(()=>{
      dispatch(setSearchValue(search));
      // Fetch documents with search
      if (search.trim()) {
        fetchDocuments({ search: search.trim() });
      } else {
        fetchDocuments();
      }
    },[search, fetchDocuments, dispatch])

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
         
        </div>
        {/* users table */}
        <div className="mt-8 px-5">
          {
            legalLoadingData ? <TableSkeleton header={6}/>:
          <LegalTable></LegalTable>
          }
        </div>
        {/* pagination */}
        <div className="py-4">
          <PaginationComponent
          page={pagination?.page||1}
          limit={pagination?.limit||10}
          total={pagination?.total||1}
          totalPages={pagination?.totalPages||1}
          isLoading={legalLoadingData}
          onPageChange={fetchAllPosts}

          ></PaginationComponent>
        </div>
         
        </div>
    ); 
}