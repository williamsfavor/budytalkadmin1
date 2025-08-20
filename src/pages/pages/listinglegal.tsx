import type { AppDispatch, RootState } from "@/store/store";
import { changeUsersTab } from "@/store/ui/uistate";

import { useDispatch, useSelector } from "react-redux";
import LegalList from "./tab/legal-list";



export default function LegalPageListing() {
  const dispatch = useDispatch<AppDispatch>();
  const { usersCurrentTab } = useSelector((state: RootState) => state.ui);

  const links = [
    { name: "Pages List", active: true, indx: 1 },
  ];

 

  function changeCurrentTab(indx: number) {
    links.map((link) => (link.indx == indx ? (link.active = true) : false));
    dispatch(changeUsersTab(indx));
  }

  return (
    <div className="w-full h-auto space-y-4">
      {/* top */}
      <div className="flex justify-between">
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
      </div>

      {/* table */}
    <LegalList />
    </div>
  );
}
