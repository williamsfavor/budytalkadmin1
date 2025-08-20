import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";
import { changeUsersTab } from "@/store/ui/uistate";
import { AnimatedTab } from "@/components/ui/pageTransition";
import { AnimatePresence } from "framer-motion";
import AllUsersTab from "./tabs/allusers";
import ReportedUsers from "./tabs/reportedusers";
import VerifiedUsersTab from "./tabs/verified";
// import { ChevronDown, RotateCcw } from "lucide-react";

export default function UsersTab() {
  const links = [
    { name: "All users", active: true, indx: 1 },
    { name: "Reported", active: false, indx: 2 },
    { name: "Verified", active: false, indx: 3 },
  ];

  const dispatch = useDispatch<AppDispatch>();
  const { usersCurrentTab } = useSelector((state: RootState) => state.ui);

  function changeCurrentTab(indx: number) {
    links.map((link) => (link.indx == indx ? (link.active = true) : false));
    dispatch(changeUsersTab(indx));
  }

  return (
    <div className="w-full h-auto space-y-4">
      {/* top */}
      <div className="flex space-x-4">
        {links.map((item) => (
          <div
            key={item.name}
            onClick={() => changeCurrentTab(item.indx)}
            className={`p-2.5 px-6 bg-white cursor-pointer rounded-md ${
              usersCurrentTab == item.indx
                ? "shadow-[var(--btn-shadow-active)] text-primary"
                : "shadow-[var(--btn-shadow)] text-gray-400"
            } `}
          >
            {item.name}
          </div>
        ))}
      </div>

      {/* table */}
      <AnimatePresence>
        {(() => {
          switch (usersCurrentTab) {
            case 1:
              return <AnimatedTab children={<AllUsersTab />} />;
            case 2:
              return <AnimatedTab children={<ReportedUsers/>} />;
              
            case 3:
              return <AnimatedTab children={<VerifiedUsersTab/>} />;

            default:
              return null;
          }
        })()}
      </AnimatePresence>
    </div>
  );
}
