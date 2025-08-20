import { changeTab } from "@/store/ui/uistate";
import {type AppDispatch, type RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";
import AllCompanies from "./tabs/all";
import ReportedCompanies from "./tabs/reported";
import { AnimatePresence } from "framer-motion";
import { AnimatedTab } from "@/components/ui/pageTransition";
import VerifiedCompanies from "./tabs/verified";

interface TabInterface {
  name:string,
  active:boolean,
  indx:number
}


export default function CompaniesTab(){

    const dispatch = useDispatch<AppDispatch>();
    const {currentCompayTab} = useSelector((state:RootState)=>state.ui);

    const links:TabInterface[] = [
        { name: "All Companies", active: true,indx:1 },
        { name: "Reported", active: false,indx:2 },
        { name: "Verified", active: false,indx:3 },
      ];

      function changeCurrentTab(indx:number){
          links.map(link=>link.indx == indx? link.active = true : false );
          dispatch(changeTab(indx));
      }

  
      return (
        <div className="w-full h-auto space-y-4">
          {/* top */}
          <div className="flex space-x-4">
            {links.map((item) => (
              <div
              key={item.name}
                onClick={ ()=> changeCurrentTab(item.indx)}
                className={`p-2.5 px-6 bg-white cursor-pointer rounded-md ${
                  currentCompayTab == item.indx
                    ? "shadow-[var(--btn-shadow-active)] text-primary"
                    : "shadow-[var(--btn-shadow)] text-gray-400"
                } `}
              >
                {item.name}
              </div>
            ))}
          </div>


          {/* table */}
            <AnimatePresence >

              {(() => {
                switch (currentCompayTab) {
                  case 1:
                    return <AnimatedTab children={ <AllCompanies/>}/>; 
                  case 2:
                    return  <AnimatedTab children={<ReportedCompanies/>} />;
                    
                  case 3:
                    return  <AnimatedTab children={<VerifiedCompanies/>} />;

                  default:
                    return null;
                }
              })()}

            </AnimatePresence>
            </div>
        );

}