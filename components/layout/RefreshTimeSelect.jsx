"use client";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { currentSyncTime, setSyncTime } from "../redux/Features/syncTime";
import { MdCloudSync } from "react-icons/md";
import { AiOutlineCloudSync } from "react-icons/ai";

const RefreshTimeSelect = () => {
  const dispatch = useDispatch();
  const currentSyncValue = useSelector(currentSyncTime);

  const handleChange = (e) => {
    const val = e.target.value;
    dispatch(setSyncTime({ time: val }));
  };

  const refreshRate = [
    { value: 3, label: "3 min" },
    { value: 5, label: "5 min" },
    { value: 8, label: "8 min" },
    { value: 10, label: "10 min" },
  ];

  return (
    <div className="flex flex-wrap justify-center items-center">
      <AiOutlineCloudSync className="text-blue-300 size-6 " />
      {/* Visible only on sm and above */}
      <div className="hidden sm:flex items-center">
        <p className="text-white ps-1 pe-1">Sync-Interval:</p>
      </div>

      {/* Visible only on small screens */}
      <p className="text-white ps-1 pe-1 sm:hidden">Sync</p>
      <select
        value={currentSyncValue}
        onChange={handleChange}
        className="text-white"
      >
        <option value="">off</option>
        {refreshRate?.map((el) => (
          <option key={el?.label} value={el?.value}>
            {el?.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default RefreshTimeSelect;
