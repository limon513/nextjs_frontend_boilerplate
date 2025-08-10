// HeaderNav.jsx
import { Button, Select } from "antd";
import { DoubleLeftOutlined, DoubleRightOutlined } from "@ant-design/icons";
import UserMenu from "./UserMenu";
import { useGetMeQuery } from "../redux/services/authApi";
import { FaUser, FaMapMarkerAlt, FaBuilding, FaClock } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";
import { isOneMoreBranch } from "../utlis/isOneMoreBranch";
import BangladeshDateAndTime from "../bangladeshDateAndTime/BangladeshDateAndTime";

const HeaderNav = ({ screens, collapsed, setCollapsed, setDrawerVisible }) => {
  const { data } = useGetMeQuery();
  const [ip, setIp] = useState({});
  const userName = data?.data?.admin?.name || data?.data?.name;
  const branch = isOneMoreBranch(data);
  const branchName = branch?.name || "সকল ব্রাঞ্চ";
  const branchAddress =
    data?.data?.branch?.address || `(${ip?.ip})-${ip?.city}-${ip?.country}`;

  useEffect(() => {
    fetch("https://ipwhois.app/json/")
      .then((res) => res.json())
      .then((data) => {
        const ipInfo = {
          city: data?.country_capital,
          country: data?.country,
          ip: data?.ip,
        };
        setIp(ipInfo);
      })
      .catch((err) => console.error("Failed to fetch IP", err));
  }, []);

  return (
    <div
      style={{
        background: "#121212",
        padding: "10px 16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {!screens.md && (
        <Button
          icon={<DoubleRightOutlined />}
          onClick={() => setDrawerVisible(true)}
        />
      )}
      {screens.md && (
        <Button
          icon={collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
          onClick={() => setCollapsed(!collapsed)}
        />
      )}
      <div className="text-white">
        <div className="bg-gray-900 text-white px-4 py-3 rounded-xl shadow flex flex-wrap gap-4 items-center justify-between">
          {/* User Info */}
          <div className="lg:flex items-center gap-2 text-sm hidden">
            <FaUser className="text-blue-400" />
            <span>{userName || "---"}</span>
          </div>

          {/* Branch Name */}
          {/* <div className="lg:flex items-center gap-2 text-sm hidden">
            <FaBuilding className="text-green-400" />
            <span>{branchName || "---"}</span>
          </div> */}

          {/* Branch Address */}
          <div className="lg:flex items-center gap-2 text-sm hidden">
            <FaMapMarkerAlt className="text-green-400" />
            <span>
              {branchAddress?.length > 34
                ? `${branchAddress.slice(0, 34)}...`
                : branchAddress || "---"}
            </span>
          </div>

          <div className="lg:flex items-center gap-2 text-sm hidden">
            <FaClock className="text-yellow-400" />
            <BangladeshDateAndTime />
          </div>
        </div>
      </div>
      <UserMenu />
    </div>
  );
};

export default HeaderNav;
