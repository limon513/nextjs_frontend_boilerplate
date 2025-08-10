"use client";

import { useState } from "react";
import clsx from "clsx";
import RollBasedTab from "./tab/RollBasedTab";
import PhoneBasedTab from "./tab/PhoneBasedTab";
import QRCodeBasedTab from "./tab/QRCodeBasedTab";
import NewAdmissionTab from "./tab/NewAdmissionTab";

export default function EnrollCourses() {
  const [activeKey, setActiveKey] = useState("2");

  const tabItems = [
    { key: "1", label: "নতুন ভর্তি", content: <NewAdmissionTab /> },
    // { key: "2", label: "রোল পেমেন্ট", content: <RollBasedTab /> },
    { key: "2", label: "ফোন পেমেন্ট", content: <PhoneBasedTab /> },
    {
      key: "3",
      label: "QR পেমেন্ট",
      content: <QRCodeBasedTab />,
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 rounded-xl flex flex-col overflow-hidden">
      {/* Tab Buttons */}
      <div className="flex flex-col sm:flex-row rounded-t-3xl overflow-hidden justify-center gap-2 bg-transparent">
        {tabItems?.map((tab) => (
          <button
            key={tab?.key}
            onClick={() => setActiveKey(tab?.key)}
            className={clsx(
              "flex-1 sm:flex-none text-center px-6 py-3 text-sm font-medium transition-all duration-300",
              "rounded-t-3xl sm:rounded-t-3xl",
              activeKey === tab?.key
                ? "bg-gray-900 text-white shadow-md"
                : "bg-gray-300 text-gray-900 hover:bg-gray-300"
            )}
          >
            {tab?.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="bg-gray-700 min-h-[200px] max-w-xl mx-auto rounded-b-2xl rounded-xl shadow-lg p-6 mt-2 sm:mt-0 transition-all duration-500 ease-in-out">
        <div className="text-2xl font-bold text-white">
          {tabItems?.find((t) => t?.key === activeKey)?.content || ""}
        </div>
      </div>
    </div>
  );
}
