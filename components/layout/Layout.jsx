"use client";
import React, { useState } from "react";
import { Layout, Grid } from "antd";
import SiderMenu from "@/components/layout/SiderMenu";
import DrawerMenu from "@/components/layout/DrawerMenu";
import HeaderNav from "@/components/layout/HeaderNavMenu";
import { useSelector } from "react-redux";
import { currentUser, userToken } from "../redux/Features/authentication";
import PersisitorReduxValue from "../redux/Provider/PersistorProvider";
import Image from "next/image";
import AccountNotActivated from "@/app/contact-admin";
import Loading from "../Loader/Loading";
import PDFContextProvider from "../helpers/pdf/PdfContextProvider";

const { Sider, Content } = Layout;
const { useBreakpoint } = Grid;

const DashboardLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const screens = useBreakpoint();
  const selector = useSelector(currentUser);
  if (!selector || selector === null) {
    return <Loading />;
  }
  return (
    <PersisitorReduxValue>
      {selector?.role === "superAdmin" ||
      (selector?.role === "admin" &&
        Array.isArray(selector?.branchId) &&
        selector?.branchId?.length > 0) ? (
        <Layout className="min-h-screen">
          {/* Sidebar (fixed on desktop) */}
          {screens.md ? (
            <Sider
              collapsed={collapsed}
              onCollapse={setCollapsed}
              breakpoint="md"
              collapsedWidth={80}
              width={220}
              style={{
                position: "fixed",
                height: "100vh",
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 100,
                overflow: "auto",
              }}
            >
              {/* Logo */}
              <div
                className="logo"
                style={{ padding: 16, textAlign: "center" }}
              >
                {collapsed ? (
                  <Image
                    src="https://fai-cg.b-cdn.net/file-1749705217008-531507289.png"
                    alt="Logo Icon"
                    width={40}
                    height={40}
                    className="mx-auto"
                    unoptimized
                  />
                ) : (
                  <Image
                    src="https://fai-cg.b-cdn.net/file-1749705217008-531507289.png"
                    alt="Achieve Management"
                    width={140}
                    height={30}
                    className="mx-auto"
                    unoptimized
                  />
                )}
              </div>

              <SiderMenu role={selector?.role} />
            </Sider>
          ) : (
            <DrawerMenu
              drawerVisible={drawerVisible}
              setDrawerVisible={setDrawerVisible}
            />
          )}

          {/* Right side layout */}
          <Layout
            style={{
              marginLeft: screens.md ? (collapsed ? 80 : 220) : 0,
            }}
          >
            <PDFContextProvider>
              {/* Fixed Header */}
              <div
                className="w-full z-50 bg-white shadow"
                style={{
                  position: "sticky",
                  top: 0,
                  zIndex: 99,
                }}
              >
                <HeaderNav
                  screens={screens}
                  collapsed={collapsed}
                  setCollapsed={setCollapsed}
                  setDrawerVisible={setDrawerVisible}
                />
              </div>

              {/* Scrollable Content */}
              <Content
                style={{
                  padding: 8,
                  marginTop: 2,
                  overflow: "auto",
                  background: "#fff",
                  minHeight: "calc(100vh - 64px)",
                }}
              >
                {children || "স্বাগতম ড্যাশবোর্ডে"}
              </Content>
            </PDFContextProvider>
          </Layout>
        </Layout>
      ) : (
        <AccountNotActivated />
      )}
    </PersisitorReduxValue>
  );
};

export default DashboardLayout;
