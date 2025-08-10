"use client";
import React, { useEffect, useState } from "react";
import moment from "moment-timezone";

// বাংলা দিনের নাম ও মাস
const bnMonths = [
  "জানুয়ারি",
  "ফেব্রুয়ারি",
  "মার্চ",
  "এপ্রিল",
  "মে",
  "জুন",
  "জুলাই",
  "আগস্ট",
  "সেপ্টেম্বর",
  "অক্টোবর",
  "নভেম্বর",
  "ডিসেম্বর",
];

const convertToBanglaNumber = (number) => {
  const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return number
    .toString()
    .split("")
    .map((char) => {
      return /\d/.test(char) ? banglaDigits[parseInt(char)] : char;
    })
    .join("");
};

const formatBanglaDate = (date) => {
  const day = convertToBanglaNumber(date.date());
  const month = bnMonths[date.month()];
  const year = convertToBanglaNumber(date.year());
  const hour = convertToBanglaNumber(date.format("hh"));
  const minute = convertToBanglaNumber(date.format("mm"));
  const period = date.format("A") === "AM" ? "AM" : "PM";

  return `${day} ${month} ${year}, ${hour}:${minute} ${period}`;
};

const BangladeshDateAndTime = () => {
  const [bdTime, setBdTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const timeInDhaka = moment().tz("Asia/Dhaka");
      const formatted = formatBanglaDate(timeInDhaka);
      setBdTime(formatted);
    };

    updateTime();
    const interval = setInterval(updateTime, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return <span>{bdTime}</span>;
};

export default BangladeshDateAndTime;
