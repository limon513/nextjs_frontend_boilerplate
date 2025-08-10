"use client";
import { currentStudentInfo } from "@/components/redux/Features/studentInfoData";
import React from "react";
import Image from "next/image";

import { useDispatch, useSelector } from "react-redux";
const CheckingInfo = () => {
  const dispatch = useDispatch();
  const student = useSelector(currentStudentInfo);
  console.log(student);
  return (
    <>
      <div className="max-w-5xl mx-auto p-6 bg-white shadow-xl rounded-xl mt-6 mb-10 space-y-8">
        <h2 className="text-3xl font-bold text-center text-green-600">
          সকল তথ্য যাচাই করুন
        </h2>

        {/* Student Section */}
        <section>
          <h3 className="text-xl font-semibold mb-2 border-b pb-1 text-gray-700">
            স্টুডেন্টের তথ্য
          </h3>
          <div className="grid md:grid-cols-2 gap-4 items-start">
            <div className="space-y-1 text-sm">
              <p>
                <strong>নাম:</strong> {student?.Name}
              </p>
              <p>
                <strong>রোল:</strong> {student?.roll}
              </p>
              <p>
                <strong>মোবাইল:</strong> {student?.Phone}
              </p>
              <p>
                <strong>ইমেইল:</strong> {student?.Email}
              </p>
              <p>
                <strong>ঠিকানা:</strong> {student?.Address}
              </p>
              <p>
                <strong>শিক্ষা প্রতিষ্ঠান:</strong> {student?.Institution}
              </p>
              <p>
                <strong>অভিবাবক মোবাইল:</strong> {student?.Parent}
              </p>
              <p>
                <strong>ফেসবুকের নাম:</strong>{" "}
                <span className="text-blue-600">{student?.FbName}</span>
              </p>
            </div>
            <div className="relative w-full h-auto aspect-square max-w-sm">
              {student?.photo && (
                <Image
                  src={student.photo}
                  alt="Student Photo"
                  fill
                  className="rounded-lg shadow object-cover"
                />
              )}
            </div>
          </div>
        </section>

        {/* Course Section */}
        <section>
          <h3 className="text-xl font-semibold mb-2 border-b pb-1 text-gray-700">
            কোর্স তথ্য
          </h3>
          <div className="grid md:grid-cols-2 gap-4 items-start">
            <div className="space-y-1 text-sm">
              <p>
                <strong>কোর্স:</strong>{" "}
                <span className="text-green-600">
                  {student?.enrollCourseInfo?.productFullName}
                </span>
              </p>
              <p>
                <strong>ক্যাটাগরি:</strong>{" "}
                {student?.enrollCourseInfo?.Category}
              </p>
              <p>
                <strong>সাব-ক্যাটাগরি:</strong>{" "}
                {student?.enrollCourseInfo?.SubCategory}
              </p>
              <p>
                <strong>প্ল্যাটফর্ম:</strong>{" "}
                {student?.enrollCourseInfo?.Platform}
              </p>
              <p>
                <strong>স্টুডেন্ট মূল্য:</strong>{" "}
                <span className="text-green-600">
                  {student?.enrollCourseInfo?.currency_amount} ৳
                </span>
              </p>
              <p>
                <strong>কমিশন:</strong> {student?.enrollCourseInfo?.Platinum} ৳
              </p>
              <p>
                <strong>পেমেন্ট:</strong>{" "}
                <span className="text-red-600">
                  {Number(student?.enrollCourseInfo?.currency_amount) -
                    Number(student?.enrollCourseInfo?.Platinum)}{" "}
                  ৳
                </span>
              </p>
            </div>
            <div className="w-full">
              {student?.enrollCourseInfo?.ProductImage && (
                <Image
                  src={student.enrollCourseInfo.ProductImage}
                  alt="Course"
                  width={500}
                  height={300}
                  unoptimized
                  className="rounded-lg shadow object-cover w-full"
                />
              )}
            </div>
          </div>
        </section>

        {/* Branch Section */}
        <section>
          <h3 className="text-xl font-semibold mb-2 border-b pb-1 text-gray-700">
            ব্রাঞ্চ তথ্য
          </h3>
          <div className="grid md:grid-cols-2 gap-4 items-start">
            <div className="space-y-1 text-sm">
              <p>
                <strong>ব্রাঞ্চ নাম:</strong> {student?.branch?.text}
              </p>
              <p>
                <strong>ঠিকানা:</strong> {student?.branch?.address}
              </p>
            </div>
            <div className="w-full">
              {student?.branch?.photo && (
                <Image
                  src={student.branch.photo}
                  alt="Branch"
                  unoptimized
                  width={500}
                  height={300}
                  className="rounded-lg shadow object-cover w-full"
                />
              )}
            </div>
          </div>
        </section>

        {/* Batch Section */}
        <section>
          <h3 className="text-xl font-semibold mb-2 border-b pb-1 text-gray-700">
            ব্যাচ সিডিউল
          </h3>
          <p className="text-sm">
            <strong>ব্যাচ:</strong> {student?.batch?.text}
          </p>
          <p className="text-sm">
            <strong>সময়:</strong> {student?.batch?.time}
          </p>
          <p className="text-sm">
            <strong>আসন সংখ্যা:</strong> {student?.batch?.max}
          </p>
          <p className="text-sm">
            <strong>এনরোল:</strong> {student?.batch?.students}
          </p>
          <p className="text-sm">
            <strong>আসন বাকি:</strong>{" "}
            <span className="text-red-400 font-bold">
              {student?.batch?.leftCapacity}
            </span>
          </p>
        </section>
      </div>
    </>
  );
};

export default CheckingInfo;
