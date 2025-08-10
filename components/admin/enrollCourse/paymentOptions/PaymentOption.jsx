"use client";
import { currentStudentInfo } from "@/components/redux/Features/studentInfoData";
import React from "react";
import { useSelector } from "react-redux";

const PaymentOption = () => {
  const enrollPaymentInfo = useSelector(currentStudentInfo);
  console.log(enrollPaymentInfo);
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-xl mt-2 mb-4">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        পেমেন্ট মেথড নির্বাচন করুন
      </h2>

      <div className="space-y-4">
        {/* bKash Button */}
        <div>
          <a href={`${enrollPaymentInfo?.payment?.Bkash}`}>
            <button className="w-full cursor-pointer flex items-center justify-center gap-4 bg-[#e2136e] text-white py-3 rounded-xl shadow hover:bg-[#c5115e] transition">
              <span className="font-semibold text-lg">বিকাশ</span>
            </button>
          </a>
        </div>

        {/* Nagad Button */}
        <div>
          <a href={`${enrollPaymentInfo?.payment?.nagad}`}>
            <button className="w-full flex cursor-pointer items-center justify-center gap-4 bg-[#f5821f] text-white py-3 rounded-xl shadow hover:bg-[#e3700c] transition">
              <span className="font-semibold text-lg">নগদ</span>
            </button>
          </a>
        </div>
        {/* cellfin Button */}
        <div>
          <a href={`${enrollPaymentInfo?.payment?.celfinUrl}`}>
            <button className="w-full cursor-pointer flex items-center justify-center gap-4 bg-green-600 text-white py-3 rounded-xl shadow hover:bg-green-500 transition">
              <span className="font-semibold text-lg">সেলফিন</span>
            </button>
          </a>
        </div>
        {/* ssl Button */}
        <div>
          <a href={`${enrollPaymentInfo?.payment?.GatewayPageURL}`}>
            <button className="w-full cursor-pointer flex items-center justify-center gap-4 bg-[#005cbf] text-white py-3 rounded-xl shadow hover:bg-[#004a99] transition">
              <span className="font-semibold text-lg">অন্যান্য</span>
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PaymentOption;
