import { Component, type ComponentType, type ReactNode } from "react";
import clsx from "clsx";
import { Link, useLocation } from "react-router-dom";
import type { SubLinks } from "./sidebar";
import { ChevronDown, ChevronRight } from "lucide-react";
import { type FC } from "react";
import { useDispatch } from "react-redux";
import { toggleDropdown } from "@/store/navbar/navslice";

interface buttonProps {
  CustomComponent: ComponentType<{ className?: string }>;
  title: string;
  active: boolean;
  subLinks?: Array<SubLinks>;
  navlink: string;
  dropdown?: boolean;
}
const NavButton: FC<buttonProps> = ({
  CustomComponent,
  title,
  active,
  subLinks,
  navlink,
  dropdown,
}) => {
  const dispatch = useDispatch();

   const location = useLocation();

  const styling = clsx(
    "w-full flex items-center px-3 rounded-[9px] ",
    active
      ? " bg-primary text-white cursor-pointer text-sm"
      : "bg-white text-gray-400 cursor-pointer hover:bg-gray-100 text-sm"
  );
  const iconStyling = clsx(!active ? "fill-[#849AA9]" : "fill-white");

  return (
    <>
      <div className={styling}>
        <Link className="w-full" to={navlink}>
          <div className="flex space-x-3 py-3  h-full">
            <span>
              <CustomComponent className={iconStyling}></CustomComponent>
            </span>
            <span>{title}</span>
          </div>
        </Link>
        {subLinks ? (
          <span
            onClick={() => dispatch(toggleDropdown(navlink))}
            className="px-1 py-1 hover:bg-gray-500/50 hover:text-primary rounded-sm"
          >
            {!dropdown ? (
              <ChevronRight className="w-[14px] h-[14px]"></ChevronRight>
            ) : (
              <ChevronDown className="w-[14px] h-[14px]"></ChevronDown>
            )}
          </span>
        ) : null}
      </div>

      <div
        className={`pl-10 py-1  ${
          subLinks != null && dropdown
            ? "h-auto w-full flex space-y-1 justify-start flex-col text-gray-400 relative "
            : "h-0 hidden"
        }`}
      >
        {subLinks?.map((item) => (
          <div
            key={item.name}
            className={`py-1 text-sm ${ location.pathname == item.link || location.pathname == item.link.slice(0,-1) ? 'text-primary':'hover:text-primary/50'} cursor-pointer `}
          >
            <Link to={item.link}>
              <span>{item.name}</span>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
};

export default NavButton;
