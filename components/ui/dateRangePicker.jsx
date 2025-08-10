"use client";
import { DatePicker } from "antd";
const { RangePicker } = DatePicker;
import moment from "moment";
import { useState } from "react";
import dayjs from "dayjs";

export default function TimeRangeSelector({ type, setType, value, setValue }) {
  let yearValue = [];
  const today = moment().format("YYYY-MM-DD");
  for (
    let i = Number(new Date().getFullYear()) - 1;
    i <= Number(new Date().getFullYear()) + 2;
    i++
  ) {
    yearValue.push(i);
  }

  const handleRangeChange = (dates, dateStrings) => {
    if (
      dateStrings &&
      dateStrings.length === 2 &&
      dateStrings[0] &&
      dateStrings[1]
    ) {
      setValue(dateStrings);
    } else {
      setValue(null);
    }
  };
  const renderInput = () => {
    switch (type) {
      case "daily":
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="p-2 border rounded"
          />
        );
      case "weekly":
        return (
          <input
            type="week"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="p-2 border rounded"
          />
        );
      case "monthly":
        return (
          <input
            type="month"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="p-2 border rounded"
          />
        );
      case "yearly":
        return (
          <select
            className="p-2 border rounded w-28"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          >
            <option value="" disabled>
              বছর নির্বাচন করুন
            </option>
            {yearValue.map((el) => (
              <option key={el} value={el}>
                {el}
              </option>
            ))}
          </select>
        );
      case "custom":
        return (
          <>
            <RangePicker
              className="custom-range-picker"
              style={{
                padding: 10,
                background: "inherit",
                color: "inherit",
              }}
              onChange={handleRangeChange}
              value={
                type === "custom" && Array.isArray(value)
                  ? [dayjs(value[0]), dayjs(value[1])]
                  : null
              }
              allowClear
            />
          </>
        );
      default:
        return null;
    }
  };
  return (
    <div className="flex gap-1 items-center">
      <select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
          if (e.target.value === "daily") {
            const date = moment().format("YYYY-MM-DD");
            setValue(date);
          } else if (e.target.value === "weekly") {
            const week = moment().format("GGGG-[W]WW");
            setValue(week);
          } else if (e.target.value === "monthly") {
            const month = moment().format("YYYY-MM");
            setValue(month);
          } else if (e.target.value === "yearly") {
            const year = moment().format("YYYY");
            setValue(year);
          } else if (e.target.value === "custom") {
            setValue([today, today]);
          } else setValue("");
        }}
        className="p-2 border rounded"
      >
        <option value="daily">Daily</option>
        <option value="weekly">Weekly</option>
        <option value="monthly">Monthly</option>
        <option value="yearly">Yearly</option>
        <option value="custom">Custom</option>
      </select>
      {renderInput()}
    </div>
  );
}
