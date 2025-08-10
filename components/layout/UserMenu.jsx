"use client";
import React, { useState } from "react";
import { Dropdown, Avatar } from "antd";
import {
  UserOutlined,
  LogoutOutlined,
  CheckCircleTwoTone,
} from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";
import {
  useGetMeQuery,
  useLogOutUserMutation,
} from "../redux/services/authApi";
import { useDispatch } from "react-redux";
import { removeUser } from "../redux/Features/authentication";
import { toast } from "sonner";
import RefreshTimeSelect from "./RefreshTimeSelect";
import PdfGeneratorButton from "../helpers/pdf/PdfGeneratorButton";

const UserMenu = () => {
  const [logout] = useLogOutUserMutation();
  const router = useRouter();
  const dispatch = useDispatch();
  const { data } = useGetMeQuery();

  const name = data?.data?.name || data?.data?.admin?.name;
  const email = data?.data?.email || data?.data?.admin?.email;

  const handleMenuClick = async ({ key }) => {
    if (key === "2") {
      try {
        const res = await logout().unwrap();
        dispatch(removeUser());
        router.push("/");
        toast.success(res?.message);
      } catch (error) {
        toast.error(error?.data?.message);
      }
    }
  };

  const userMenuItems = [
    {
      key: "1",
      label: (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            color: "#2c3447",
            fontWeight: 500,
            padding: 4,
          }}
        >
          <div className="flex flex-col">
            <div>
              <span className="font-bold text-lg">{name} </span>
              <CheckCircleTwoTone twoToneColor="#52c41a" />
            </div>
            <span>{email}</span>
          </div>
        </div>
      ),
      disabled: true,
    },
    {
      key: "2",
      label: (
        <span
          style={{
            color: "#ff4d4f",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <LogoutOutlined />
          লগআউট
        </span>
      ),
    },
  ];
  const path = usePathname();
  const isValidFirstSegment = (path) => /^\/[^\/]+$/.test(path);
  const isDashboardPath = isValidFirstSegment(path);
  return (
    <>
      <RefreshTimeSelect />
      {isDashboardPath ? <PdfGeneratorButton /> : null}
      <Dropdown
        menu={{
          items: userMenuItems,
          onClick: handleMenuClick,
        }}
        trigger={["hover"]}
      >
        <span>
          <Avatar
            style={{ backgroundColor: "#2c3447", cursor: "pointer" }}
            icon={<UserOutlined />}
          />
        </span>
      </Dropdown>
    </>
  );
};

export default UserMenu;
