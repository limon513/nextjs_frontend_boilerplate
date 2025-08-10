// DrawerMenu.jsx
import React from "react";
import { Drawer } from "antd";
import SiderMenu from "./SiderMenu";
import { useSelector } from "react-redux";
import { currentUser } from "../redux/Features/authentication";

const DrawerMenu = ({ drawerVisible, setDrawerVisible }) => {
  const selector = useSelector(currentUser);
  return (
    <Drawer
      title="Menu"
      placement="left"
      onClose={() => setDrawerVisible(false)}
      open={drawerVisible}
      style={{ padding: 0, backgroundColor: "#111827" }}
      closeIcon={<span style={{ color: "white", fontSize: 20 }}>×</span>}
    >
      <SiderMenu role={selector?.role} setDrawerVisible={setDrawerVisible} />
    </Drawer>
  );
};

export default DrawerMenu;
