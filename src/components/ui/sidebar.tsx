import { type ComponentType, useEffect } from "react";
import Logo from "@/assets/budytalk.svg";
import NavButton from "./navButton";
import LogoutIcon from "../icons/logout";
import { useSelector, useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "@/store/store";
import { updateActiveLinks } from "@/store/navbar/navslice";
import FeedIcon from "@/components/icons/feed";
import ContentIcon from "@/components/icons/content";
import SettingsIcon from "@/components/icons/settings";
import GroupIcon from "@/components/icons/group";
import DashboardIcon from "@/components/icons/dashboard";
import { PageIcon } from "../icons/pagesIcons";
import { logout } from "@/store/auth/auth";

interface IconProps {
  className?: string;
}

export interface SubLinks {
  name: string;
  componentKey?: string;
  active: boolean;
  link: string;
}

// Map component keys to actual components
const iconMap: Record<string, ComponentType<IconProps>> = {
  DashboardIcon,
  GroupIcon,
  FeedIcon,
  ContentIcon,
  PageIcon,
  SettingsIcon,
};

const NavBar = () => {
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const links = useSelector((state: RootState) => state.nav.links);
  const navigate = useNavigate();

  // Update active links when route changes
  useEffect(() => {
    dispatch(updateActiveLinks(location.pathname));
  }, [location.pathname, dispatch]);

  async function logoutApp() {
    await dispatch(logout()).then((action) => {
      if (action.payload === true) {
        navigate('/loading');
      }
    });
  }

  return (
    <div className="w-[280px] flex flex-col justify-between h-full space-y-8 bg-white shadow-lg px-3 py-7">
      <div className="space-y-12 flex items-center flex-col">
        <img src={Logo} className="h-[45px]" alt="Budytalk Logo" />

        <div className="flex flex-col h-auto items-center space-y-1">
          {links.map((link) => {
            const CustomComponent = iconMap[link.componentKey];
            return (
              <NavButton
                key={link.link}
                navlink={link.link}
                active={link.active}
                subLinks={link.sublinks}
                dropdown={link.dropdown!}
                CustomComponent={CustomComponent}
                title={link.name}
              />
            );
          })}
        </div>
      </div>

      <div onClick={() => logoutApp()} className="p-4 px-6 hover:bg-gray-200 cursor-pointer rounded-[8px] space-x-3 text-sm text-gray-500 flex items-center">
        <LogoutIcon />
        <span>Log out</span>
      </div>
    </div>
  );
};

export default NavBar;