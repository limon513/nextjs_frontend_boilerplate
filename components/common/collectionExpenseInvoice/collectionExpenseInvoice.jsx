"use client";
import React from "react";

const InvoiceSummary = ({
  amount,
  compensatAmount,
  frequencyValue,
  offlineAmount,
  onlineAmount,
  tranxId,
  branch,
  course,
  studentInfo,
  digitalInvoice,
}) => {
  return (
    <div className="px-6 pt-2 bg-white border border-gray-200 rounded-lg shadow-sm mx-auto">
      {/* Header with Logo */}
      <div className="flex items-center justify-center">
        <p className="text-2xl font-bold text-slate-600">{branch?.name}</p>
      </div>

      {/* Invoice Meta */}
      <div className="flex justify-between mb-2">
        <div>
          <p className="text-sm">
            <span className="font-medium">তারিখঃ</span> {frequencyValue}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm">
            <span className="font-medium">ট্রানজেকশন আইডিঃ</span>{" "}
            <span className="font-semibold text-blue-600">#{tranxId}</span>
          </p>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between">
          <h3 className="font-medium mb-2">বিক্রয়ের সারাংশঃ</h3>
          <h3 className="font-medium mb-2">
            শিক্ষার্থীঃ{" "}
            <span className="font-semibold text-blue-600">{studentInfo}</span>{" "}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-white">
                <th className="py-2 px-4 border text-left">কোর্স</th>
                <th className="py-2 px-4 border text-left">বিক্রয়মূল্য</th>
                <th className="py-2 px-4 border text-center">ভর্তুকি/খরচ</th>
                <th className="py-2 px-4 border text-center">অনলাইন</th>
                <th className="py-2 px-4 border text-center">অফলাইন</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 px-4 border text-left">{course}</td>
                <td className="py-2 px-4 border">৳ {amount}</td>
                <td className="py-2 px-4 border text-center">
                  ৳ {compensatAmount}
                </td>
                <td className="py-2 px-4 border text-center">
                  ৳ {onlineAmount}
                </td>
                <td className="py-2 px-4 border text-center">
                  ৳ {offlineAmount}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceSummary;
