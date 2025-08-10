import {
  DashboardOutlined,
  TeamOutlined,
  UserOutlined,
  KeyOutlined,
  SettingOutlined,
  StockOutlined,
} from "@ant-design/icons";
import { RxDashboard } from "react-icons/rx";
import {
  GiGraduateCap,
  GiKeyLock,
  GiSellCard,
  GiStockpiles,
} from "react-icons/gi";
import { GiTreeBranch } from "react-icons/gi";
import { LuGitBranchPlus } from "react-icons/lu";
import { MdForwardToInbox } from "react-icons/md";
import { USER_ROLE } from "../constants/userRole/UserRoles";
import { GiPayMoney } from "react-icons/gi";
import { MdOutlineManageAccounts } from "react-icons/md";
import { MdOutlineGroupAdd } from "react-icons/md";
import { MdAssuredWorkload } from "react-icons/md";
import { FaPassport, FaUserGraduate } from "react-icons/fa";
import { TbMassage } from "react-icons/tb";

// All routes with submenu support
export const allRoutes = [
  {
    roles: [USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN],
    path: "/",
    label: "ড্যাশবোর্ড",
    icon: <RxDashboard />,
  },
  {
    roles: [USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN],
    label: "আয়ের বিবরণ",
    icon: <FaPassport />,
    children: [
      {
        path: "/collection",
        label: "আয়সমূহ",
        icon: <GiPayMoney />,
      },
    ],
  },
  {
    roles: [USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN],
    label: "ব্যয়ের বিবরণ",
    icon: <GiSellCard />,
    children: [
      {
        path: "/create-expense",
        label: "ব্যয়ের হিসাব",
        icon: <MdOutlineGroupAdd />,
      },
      {
        path: "/create-expense-type",
        label: "ব্যয়ের ধরণসমূহ",
        icon: <GiPayMoney />,
      },
    ],
  },
  {
    roles: [USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN],
    label: "ম্যানেজার কর্নার",
    icon: <MdOutlineManageAccounts />,
    isManagerCorner: true,
    children: [
      {
        path: "/create-admin",
        label: "তালিকা",
        icon: <MdOutlineGroupAdd />,
      },
      {
        path: "/assign-admin",
        label: "ব্রাঞ্চে সংযুক্তকরন",
        icon: <MdAssuredWorkload />,
      },
    ],
  },
  {
    roles: [USER_ROLE.SUPER_ADMIN, USER_ROLE.ADMIN],
    label: "বিনিয়োগ কর্নার",
    icon: <StockOutlined />,
    isManagerCorner: true,
    children: [
      {
        path: "/investment",
        label: "বিনিয়োগ করুন",
        icon: <StockOutlined />,
      },
    ],
  },
  // {
  //   roles: [USER_ROLE.ADMIN],
  //   label: "স্টুডেন্ট কর্নার",
  //   icon: <FaUserGraduate />,
  //   children: [
  //     {
  //       path: "/enroll-course",
  //       label: "এডমিশন পয়েন্ট",
  //       icon: <GiGraduateCap />,
  //     },
  //   ],
  // },

  {
    roles: [USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN],
    path: "/sms-send",
    label: "এসএমএস পোর্টাল",
    icon: <MdForwardToInbox />,
  },
  {
    roles: [USER_ROLE.ADMIN],
    path: "/change-password",
    label: "পাসওয়ার্ড পরিবর্তন",
    icon: <GiKeyLock />,
  },
];
