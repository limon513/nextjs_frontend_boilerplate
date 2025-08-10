"use client";
import React, { useState } from "react";
import { Dropdown, Button, Input, Divider, message, Menu } from "antd";
import { FileTextOutlined, SendOutlined } from "@ant-design/icons";
import {
  useGetAllDraftQuery,
  useSendSmsDraftMutation,
} from "@/components/redux/services/studentInfoApi";
import { toast } from "sonner";
import { useGetMeQuery } from "@/components/redux/services/authApi";
const { TextArea } = Input;

const IconSmsDraftsMenu = ({ drafsValue, setDrafsValue }) => {
  const [customMessage, setCustomMessage] = useState("");
  const [error, setError] = useState("");
  const { data } = useGetAllDraftQuery({});
  const [sendDraft, { isLoading }] = useSendSmsDraftMutation();
  const { data: userInfo } = useGetMeQuery({});
  const draftsData = data?.data || [];
  const branchInfo = userInfo?.data?.branch;

  const handleSave = async () => {
    // Validate before saving
    if (!customMessage.trim()) {
      setError("ফিল্ডটি অবশ্যই পূরণ করতে হবে");
      return;
    }
    if (customMessage.length < 10) {
      setError("কমপক্ষে ১০ অক্ষরের হতে হবে");
      return;
    }
    if (customMessage.length > 300) {
      setError("সর্বোচ্চ ৩০০ অক্ষরের হতে পারবে");
      return;
    }

    setError("");
    try {
      const res = await sendDraft({ draft: customMessage }).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        setCustomMessage("");
      }
    } catch (error) {
      toast.error(error?.data?.message || "দুঃখিত! ম্যাসেজটি সেন্ড হয় নি");
    }
  };

  //Draft Items Generate
  const draftItems = draftsData?.map((el) => ({
    key: el?.id,
    label: el?.draft,
  }));

  if (branchInfo && Array.isArray(draftItems)) {
    draftItems?.unshift({
      key: branchInfo?.id,
      label: branchInfo?.address,
    });
  }

  const draftContent = () => (
    <div
      style={{
        maxWidth: 320,
        width: "70vw",
        maxHeight: "60vh",
        overflowY: "auto",
        padding: 12,
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* <Menu
        onClick={(info) => {
          const clickedItem = draftItems?.find((item) => item.key === info.key);
          setDrafsValue(clickedItem?.label || "");
        }}
        style={{
          border: "none",
          boxShadow: "none",
          background: "transparent",
        }}
        items={draftItems}
      /> */}

      <div style={{ display: "flex", flexDirection: "column" }}>
        {draftItems.map((item, index) => (
          <div
            key={item.key}
            onClick={() => setDrafsValue(item.label)}
            style={{
              padding: "10px 12px",
              fontSize: "14px",
              cursor: "pointer",
              borderBottom:
                index !== draftItems.length - 1 ? "1px solid #eaeaea" : "none",
              backgroundColor: "white",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "#f5f5f5")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "white")
            }
          >
            {index + 1}. {item.label}
          </div>
        ))}
      </div>

      <Divider style={{ margin: "12px 0" }} />

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ position: "relative" }}>
          <TextArea
            rows={3}
            placeholder="আপনার ম্যাসেজ লিখুন..."
            value={customMessage}
            onChange={(e) => {
              setCustomMessage(e.target.value);
              if (error) setError("");
            }}
            style={{
              borderColor: error ? "#ff4d4f" : undefined,
            }}
            maxLength={300}
          />
          <div
            style={{
              position: "absolute",
              bottom: 4,
              right: 8,
              fontSize: "12px",
              color: error ? "#ff4d4f" : "#9ca3af",
            }}
          >
            {error ? error : `${customMessage.length} / 300`}
          </div>
        </div>
        <Button
          type="primary"
          icon={<SendOutlined />}
          onClick={handleSave}
          loading={isLoading}
          block
        >
          ম্যাসেজ সেভ রাখুন
        </Button>
      </div>
    </div>
  );

  return (
    <Dropdown
      popupRender={draftContent}
      trigger={["click"]}
      placement="bottomRight"
      overlayStyle={{ zIndex: 1050 }}
    >
      <Button
        shape="circle"
        icon={<FileTextOutlined />}
        title="Open Drafts"
        style={{ marginLeft: 8 }}
      />
    </Dropdown>
  );
};

export default IconSmsDraftsMenu;
