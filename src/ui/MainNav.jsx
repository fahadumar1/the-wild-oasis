import { NavLink } from "react-router";
import { HiOutlineHome, HiOutlineUsers } from "react-icons/hi";
import {
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineHomeModern,
} from "react-icons/hi2";

const navLink =
  "group flex items-center gap-5 px-6 py-3  font-medium transition-all duration-150 hover:rounded-sm hover:bg-gray-50 hover:text-gray-800 active:rounded-sm active:bg-gray-50 active:text-gray-800 [&.active]:rounded-sm [&.active]:bg-gray-50";
const navIcons =
  "h-8 w-8 text-gray-400 transition-all duration-150 group-hover:text-brand-600 group-active:text-brand-600 group-[&.active]:text-brand-600";

const MainNav = () => {
  return (
    <nav>
      <ul className="flex flex-col gap-3.5">
        <li>
          <NavLink to="/dashboard" className={navLink}>
            <HiOutlineHome className={navIcons} />
            <span>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/bookings" className={navLink}>
            <HiOutlineCalendarDays className={navIcons} />
            <span>Bookings</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/cabins" className={navLink}>
            <HiOutlineHomeModern className={navIcons} />
            <span>Cabins</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/users" className={navLink}>
            <HiOutlineUsers className={navIcons} />
            <span>User</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/settings" className={navLink}>
            <HiOutlineCog6Tooth className={navIcons} />
            <span>Settings</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default MainNav;
