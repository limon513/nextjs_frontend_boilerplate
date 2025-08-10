import React from "react";
import { Modal, Button, Typography } from "antd";
import { CloseOutlined } from "@ant-design/icons";

const { Title } = Typography;

export default function ACSFullScreenDialog({
  title,
  open,
  setOpen,
  children,
}) {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      // width={{ sm: "100vw", md: "100vw", lg: "80vw", xl: "80vw", xxl: "50vw" }}
      width={{ sm: "100vw", md: "100vw", lg: "70vw", xl: "60vw", xxl: "50vw" }}
      style={{
        // top: 0,
        padding: 0,
        // height: "100vh",
        maxWidth: "100vw",
      }}
      styles={{
        body: {
          // height: "calc(90vh - 10px)",
          // overflow: "auto",
          overflow: "visible",
          padding: 0,
        },
      }}
      closable={false}
      maskClosable={true}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{ marginLeft: "auto" }}
          className="bg-red-400 text-white rounded-full pr-0 mr-0 mt-1"
        >
          <Button
            type="text"
            onClick={handleClose}
            style={{
              color: "#fff",
              fontSize: "16px",
              textAlign: "right",
              fontWeight: "bolder",
              padding: 0,
            }}
            icon={<CloseOutlined style={{ fontSize: 24 }} />}
          ></Button>
        </div>
      </div>
      <div className="lg:p-4 lg:pt-1 pb-3">{children}</div>
    </Modal>
  );
}
