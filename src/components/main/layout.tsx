import NavBar from "../ui/sidebar";
import { Link, Outlet, useLocation } from "react-router-dom";
import CustomInput from "../ui/inputComp";
import { Bell, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Notification from "../ui/notificatins";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { toggleNotificationModel } from "@/store/ui/uistate";

function AppLayout() {

    const location = useLocation();

    const [currentLocation, setCurrentLocation] = useState<string>();
    const [search, setSearch] = useState('');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const {showNavBarModel} = useSelector((state:RootState)=>state.ui);
    const dispatch = useDispatch();
    
    // console.log(user);

    useEffect(()=>{
        setCurrentLocation(location.pathname);
    },[location.pathname]);


    function capitalise(word: string): string {
        if (!word) return '';
        return word.charAt(0).toUpperCase() + word.slice(1);
    }

    return (
      <div className="flex w-screen h-screen">
        <NavBar></NavBar>
        <div className="container mx-auto">
        <div className="w-full h-screen relative  overflow-y-auto p-7">

           
          <div className="flex justify-between sticky top-0  py-3 items-center z-10">
            <motion.div
              className="flex items-center space-x-2 text-gray-600 bg-white px-3 py-2 rounded-full"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.3 }}
            >
              {currentLocation?.split('/').filter(Boolean).map((segment, index, arr) => (
              <motion.span
                key={index}
                className={`text-2xl cursor-pointer ${index === arr.length - 1 ? 'font-bold text-gray-700' : 'text-gray-400'}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                {
                  arr.length-1 > index?
                  <Link to={'/'+segment}>
                    {

                    capitalise(segment)
                    }
                  </Link> : segment.length >= 20?`${segment.slice(0,10)}...` : capitalise(segment)
                }
                {index < arr.length - 1 && <span className="mx-1">/</span>}
              </motion.span>
              ))}
            </motion.div>

            <div className="flex gap-3 items-center justify-center relative">
              <div className="w-[200px] h-full flex items-center justify-center">
                <CustomInput
                  parentStyle={true}
                  iconPosition="left"
                  inputType="search"
                  value={search}
                  onChange={(e)=>setSearch(e.target.value)}
                  placeholder="search anything ..."
                  customStyle="shadow-[var(--shadow-lg-up)] border-transparent bg-white"
                ></CustomInput>
              </div>

              <div className="shadow-[var(--shadow-lg-up)] flex bg-white w-[200px] justify-evenly rounded-2xl space-x-1 items-center p-2">
                <div className="w-[30px] h-[30px] bg-gray-200 rounded-full"></div>
                <div className="flex flex-col text-xs">
                  <span className="font-bold">{user?.firstName} {user?.lastName}</span>
                  <span className="text-xs">Admin</span>
                </div>

                <div className="flex items-center gap-2">
                <Bell className="w-[20px] cursor-pointer" onClick={()=> dispatch(toggleNotificationModel(!showNavBarModel))} ></Bell>
                  <ArrowDown></ArrowDown>
                </div>
              </div>
              {
                showNavBarModel?
                <Notification message="Notifications" type="info" />
                :<></>
              }

            </div>
          </div>

          {/* layout */}
          <div className="mt-6">
          <Outlet></Outlet>
          </div>
        </div>
        </div>
      </div>
    );
  
}

export default AppLayout;
