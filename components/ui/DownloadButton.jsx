import { Button } from "antd";
import React from "react";
import { FaDownload } from "react-icons/fa";

const DownloadButton = ({ onClick }) => {
  return (
    <>
      <Button
        onClick={onClick}
        style={{
          marginLeft: "0.75rem",
          marginRight: "0.75rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "2.5em",
          paddingLeft: "1rem",
          paddingRight: "1rem",
          color: "white",
          fontSize: "1rem",
          fontWeight: "bold",
          borderRadius: "0.625em",
          backgroundColor: "#1D4ED8",
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
        icon={<FaDownload />}
      >
        ডাউনলোড রিপোর্ট
      </Button>
    </>
  );
};

export default DownloadButton;
