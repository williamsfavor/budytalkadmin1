import { AnimatedTab } from "@/components/ui/pageTransition";
import type { AppDispatch, RootState } from "@/store/store";
import { changeUsersTab } from "@/store/ui/uistate";
import { AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import AllPosts from "./tabs/allPosts";
import ReportedPosts from "./tabs/reportedPosts";
import DeletedPosts from "./tabs/deletedPosts";
// import { useEffect } from "react";

export default function PostsTab() {
  const dispatch = useDispatch<AppDispatch>();
  const { usersCurrentTab } = useSelector((state: RootState) => state.ui);

  const links = [
    { name: "All Posts", active: true, indx: 1 },
    { name: "Reported", active: false, indx: 2 },
    { name: "Deleted", active: false, indx: 3 },
  ];

 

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
              return <AnimatedTab children={<AllPosts />} />;
            case 2:
              return <AnimatedTab children={<ReportedPosts />} />;

            case 3:
              return <AnimatedTab children={<DeletedPosts />} />;

            default:
              return null;
          }
        })()}
      </AnimatePresence>
    </div>
  );
}
