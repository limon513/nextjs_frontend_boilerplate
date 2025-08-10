"use client";

import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import { useGetAllCollectionsQuery } from "@/components/redux/services/collectionApi";
import { useGetAllExpenseQuery } from "@/components/redux/services/expenceApi";
import TimeRangeSelector from "@/components/ui/dateRangePicker";
import { Divider, Select, Tooltip } from "antd";
import moment from "moment";
import { useState } from "react";
import { TbCoinTaka, TbCurrencyTaka } from "react-icons/tb";
import DashboardComponentSkeleton from "./DashboardSkeliton";
import BubbleChartSection from "./Charts/Charts";
import { useSelector } from "react-redux";
import { currentUser } from "@/components/redux/Features/authentication";
import CourseSelector from "../courseSelector";
import { useGetAllAchivesCoursesQuery } from "@/components/redux/services/courseAndBranchApi";
import { currentSyncTime } from "@/components/redux/Features/syncTime";
import PdfWrapper from "@/components/helpers/pdf/PdfWrapper";
import { CiUser } from "react-icons/ci";
import { LuBadgeInfo } from "react-icons/lu";
import ActivityLog from "@/components/superAdmin/ActivityLogs/activityLogComponent";
import { RxActivityLog } from "react-icons/rx";
import { useGetMeQuery } from "@/components/redux/services/authApi";
import { isOneMoreBranch } from "@/components/utlis/isOneMoreBranch";
import { useGetAllInvestmentsQuery } from "@/components/redux/services/investmentsApi";
import { useGetAllInvestmentQuery } from "@/components/redux/services/investApi";

export default function DashboardComponent() {
  const currentMonth = moment().format("YYYY-MM");
  const [type, setType] = useState("monthly");
  const [value, setValue] = useState(currentMonth);
  const syncTime = useSelector(currentSyncTime);
  const [branch, setBranch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [course, setCourse] = useState("");
  const user = useSelector(currentUser);
  const { data: achieveCourses = [] } = useGetAllAchivesCoursesQuery();
  const { data } = useGetMeQuery();
  const branchInfo = isOneMoreBranch(data);
  // const isCallBranchApi = user?.role == "superAdmin" ? true : false;
  //Query Build
  let query = [
    {
      filter: branch,
    },
    {
      time: value,
    },
    {
      course: course,
    },
  ];

  const {
    data: metaData,
    isLoading: expenseLoading,
    isFetching: expenseFetching,
  } = useGetAllExpenseQuery(query, {
    pollingInterval: Number(syncTime) * 60 * 1000,
  });
  const {
    data: allBranches,
    isLoading: branchLoading,
    isFetching: branchFetching,
  } = useGetAllBranchQuery();
  const {
    data: collections,
    isLoading: collectionLoading,
    isFetching: collectionFetching,
  } = useGetAllCollectionsQuery(query, {
    pollingInterval: Number(syncTime) * 60 * 1000,
  });
  const {
    data: investments,
    isLoading: loadingInvestMents,
    isFetching: fatchingInvestMents,
  } = useGetAllInvestmentsQuery(query, {
    pollingInterval: Number(syncTime) * 60 * 1000,
  });

  // const {
  //   data: investments,
  //   isLoading: investmentLoading,
  //   isFetching: investmentFetchin,
  // } = useGetAllInvestmentQuery(query, {
  //   pollingInterval: Number(syncTime) * 60 * 1000,
  // });

  //all branches
  const options = allBranches?.data?.map((el) => ({
    label: el?.name,
    value: el?.name,
  }));

  //
  Array.isArray(options)
    ? options.unshift({
        label: "All Branch",
        value: "",
      })
    : options;

  //Expense
  const presentAmount = metaData?.meta?.PresentAmount?._sum?.amount || 0;
  const previousAmount = metaData?.meta?.PreviousAmount?._sum?.amount || 0;
  const expenseByBranches = metaData?.meta?.expenseByBranches;
  const expenseByCategory = metaData?.meta?.expenseByExpenseType;

  let percentageCalculate = Math.floor(
    ((presentAmount - previousAmount) / previousAmount) * 100
  );

  percentageCalculate === Infinity
    ? (percentageCalculate = 100)
    : percentageCalculate;

  //collection Online
  const presentCollectionOnlineAmount =
    collections?.meta?.PresentAmount?._sum?.onlineAmount || 0;
  const previousCollectionOnlineAmount =
    collections?.meta?.PreviousAmount?._sum?.onlineAmount || 0;
  const collectionByBranch = collections?.meta?.collectionByBranches;

  let percentageCollectionOnlineCalculate = Math.floor(
    ((presentCollectionOnlineAmount - previousCollectionOnlineAmount) /
      previousCollectionOnlineAmount) *
      100
  );

  percentageCollectionOnlineCalculate === Infinity
    ? (percentageCollectionOnlineCalculate = 100)
    : percentageCollectionOnlineCalculate;

  //collection Offline
  const presentCollectionOfflineAmount =
    collections?.meta?.PresentAmount?._sum?.offlineAmount || 0;
  const previousCollectionOfflineAmount =
    collections?.meta?.PreviousAmount?._sum?.offlineAmount || 0;

  let percentageCollectionOfflineCalculate = Math.floor(
    ((presentCollectionOfflineAmount - previousCollectionOfflineAmount) /
      previousCollectionOfflineAmount) *
      100
  );

  percentageCollectionOfflineCalculate === Infinity
    ? (percentageCollectionOfflineCalculate = 100)
    : percentageCollectionOfflineCalculate;

  //Collection Total Earn
  const totalEarn =
    Number(presentCollectionOnlineAmount) +
    Number(presentCollectionOfflineAmount);
  const previousTotalEarn =
    Number(previousCollectionOnlineAmount) +
    Number(previousCollectionOfflineAmount);

  let percentageCollectionTotalEarn = Math.floor(
    ((totalEarn - previousTotalEarn) / previousTotalEarn) * 100
  );

  percentageCollectionTotalEarn === Infinity
    ? (percentageCollectionTotalEarn = 100)
    : percentageCollectionTotalEarn;

  if (
    expenseLoading ||
    expenseFetching ||
    branchLoading ||
    branchFetching ||
    collectionLoading ||
    collectionFetching ||
    loadingInvestMents ||
    fatchingInvestMents
  ) {
    return <DashboardComponentSkeleton />;
  }
  const collectionsByCoursesStudent = collections?.meta?.collectionByCourse;
  const collectionByBranchStudent = collections?.meta?.collectionByBranches;

  //net Amount
  const netPreviousEarn = previousCollectionOfflineAmount - previousAmount;
  const presentNetAmount = presentCollectionOfflineAmount - presentAmount;
  let netAmountPercentage = Math.floor(
    ((presentNetAmount - netPreviousEarn) / netPreviousEarn) * 100
  );
  netAmountPercentage === Infinity || netAmountPercentage === -Infinity
    ? (netAmountPercentage = 100)
    : netAmountPercentage;

  //Student Count
  const presentStudentCount = collections?.meta?.totalPresentStudentEnrollment;
  const previousStudentCount =
    collections?.meta?.totalPreviousStudentEnrollment;

  let studentCountPercentage = Math.floor(
    ((presentStudentCount - previousStudentCount) / previousStudentCount) * 100
  );

  studentCountPercentage === Infinity
    ? (studentCountPercentage = 100)
    : studentCountPercentage;

  const spendTypeBasedTotalAmount = expenseByCategory?.reduce((total, el) => {
    return total + (Number(el?._sum?.amount) || 0);
  }, 0);

  const branchTotalSpendAmount = expenseByBranches?.reduce((total, el) => {
    return total + (Number(el?._sum?.amount) || 0);
  }, 0);

  const branchEarnTotalAmount = collectionByBranch?.reduce((total, el) => {
    return (
      total +
      (Number(el?._sum?.onlineAmount) || 0) +
      (Number(el?._sum?.offlineAmount) || 0)
    );
  }, 0);

  const courseEnrollmentTotalStudent = collectionsByCoursesStudent?.reduce(
    (total, el) => {
      return total + (Number(el?._count?.tranxId) || 0);
    },
    0
  );

  const branchEnrollmentTotalStudent = collectionByBranchStudent?.reduce(
    (total, el) => {
      return total + (Number(el?._count?.tranxId) || 0);
    },
    0
  );

  //sorting
  const expenseByCategorySorted = [...(expenseByCategory || [])].sort(
    (a, b) => {
      return (b?._sum?.amount || 0) - (a?._sum?.amount || 0);
    }
  );

  const expenseByBranchesSorted = [...(expenseByBranches || [])].sort(
    (a, b) => {
      return (b?._sum?.amount || 0) - (a?._sum?.amount || 0);
    }
  );

  const collectionByBranchSorted = [...(collectionByBranch || [])].sort(
    (a, b) => {
      const aTotal =
        (a?._sum?.onlineAmount || 0) + (a?._sum?.offlineAmount || 0);
      const bTotal =
        (b?._sum?.onlineAmount || 0) + (b?._sum?.offlineAmount || 0);
      return bTotal - aTotal;
    }
  );

  const collectionsByCoursesStudentSorted = [
    ...(collectionsByCoursesStudent || []),
  ].sort((a, b) => {
    return (b?._count?.tranxId || 0) - (a?._count?.tranxId || 0);
  });

  const collectionByBranchStudentSorted = [
    ...(collectionByBranchStudent || []),
  ].sort((a, b) => {
    return (b?._count?.tranxId || 0) - (a?._count?.tranxId || 0);
  });

  const totalInvestMents = investments?.meta?.PresentAmount?._sum?.amount || 0;
  return (
    <main className="min-h-screen text-[#fff]">
      <div className="bg-[#1F2937] p-2 px-4 mb-2 rounded-md">
        {/* Above Filter Navbar */}
        <div className="flex flex-wrap lg:justify-between justify-center items-center gap-3">
          <TimeRangeSelector
            type={type}
            setType={setType}
            value={value}
            setValue={setValue}
          />
          <CourseSelector
            courses={achieveCourses?.data}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedSubCategory={selectedSubCategory}
            setSelectedSubCategory={setSelectedSubCategory}
            course={course}
            setCourse={setCourse}
          />

          {user?.role == "superAdmin" ||
          (user?.role == "admin" && !branchInfo) ? (
            <>
              <select
                value={branch}
                onChange={(e) => setBranch(e?.target.value)}
                className="border p-0.5 rounded"
              >
                <option value="">ব্রাঞ্চ নির্বাচন করুন</option>
                {options?.map((el) => (
                  <option key={el?.label} value={el?.value}>
                    {el?.label}
                  </option>
                ))}
              </select>
            </>
          ) : null}
        </div>
      </div>
      <PdfWrapper time={value}>
        {/* Card Based Info and chart */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-[#fff]">
          {/* Left Side  */}
          <div className="md:col-span-5">
            {/* Income */}
            <div className="bg-[#1F2937] px-4 py-5 rounded-xl shadow mb-3 space-y-1">
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2 gap-4">
                <div>
                  <p className="text-[#9CA3AF] flex gap-1 items-center">
                    মোট আয়
                    <Tooltip
                      placement="bottom"
                      title={"অনলাইনে মোট আয় + অফলাইনে মোট আয়"}
                    >
                      <LuBadgeInfo className="text-blue-600" />
                    </Tooltip>
                  </p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <TbCurrencyTaka />
                    {totalEarn}
                  </h2>
                  {percentageCollectionTotalEarn ? (
                    percentageCollectionTotalEarn < 0 ? (
                      <p className="text-[#EF4444] text-sm">
                        ▼ {Math.abs(percentageCollectionTotalEarn)}% পূর্বে (
                        {previousTotalEarn})
                      </p>
                    ) : (
                      <p className="text-[#22C55E] text-sm">
                        ▲ {Math.abs(percentageCollectionTotalEarn)}% পূর্বে (
                        {previousTotalEarn})
                      </p>
                    )
                  ) : null}
                </div>
                {/* Secound col */}
                <div>
                  <p className="text-[#9CA3AF] flex gap-1 items-center">
                    অফলাইনের আয়
                    <Tooltip
                      placement="bottom"
                      title={"অফলাইনের মোট আয় - অফলাইনের মোট ব্যয়"}
                    >
                      <LuBadgeInfo className="text-blue-600" />
                    </Tooltip>
                  </p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <TbCurrencyTaka />
                    {presentNetAmount}
                  </h2>
                  {netAmountPercentage ? (
                    // netAmountPercentage < 0 ||
                    presentNetAmount < netPreviousEarn ? (
                      <p className=" text-[#EF4444] text-sm">
                        ▼ {Math.abs(netAmountPercentage)}% পূর্বে (
                        {netPreviousEarn})
                      </p>
                    ) : (
                      <p className="text-[#22C55E] text-sm">
                        ▲ {Math.abs(netAmountPercentage)}% পূর্বে (
                        {netPreviousEarn})
                      </p>
                    )
                  ) : null}
                </div>
              </div>
            </div>

            <div className="bg-[#1F2937] px-4 py-5 rounded-xl shadow mb-3 space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2 gap-4">
                {/* Online */}
                <div>
                  <p className="text-[#9CA3AF]">অনলাইনে মোট আয়</p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <TbCurrencyTaka />
                    {presentCollectionOnlineAmount}
                  </h2>
                  {percentageCollectionOnlineCalculate ? (
                    percentageCollectionOnlineCalculate < 0 ? (
                      <p className="text-[#EF4444] text-sm">
                        ▼ {Math.abs(percentageCollectionOnlineCalculate)}%
                        পূর্বে ({previousCollectionOnlineAmount})
                      </p>
                    ) : (
                      <p className="text-[#22C55E] text-sm">
                        ▲ {Math.abs(percentageCollectionOnlineCalculate)}%
                        পূর্বে ({previousCollectionOnlineAmount})
                      </p>
                    )
                  ) : null}
                </div>
                {/* Offline */}
                <div>
                  <p className="text-[#9CA3AF]">অফলাইনে মোট আয়</p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <TbCurrencyTaka />
                    {presentCollectionOfflineAmount}
                  </h2>
                  {percentageCollectionOfflineCalculate ? (
                    percentageCollectionOfflineCalculate < 0 ? (
                      <p className="text-[#EF4444] text-sm">
                        ▼ {Math.abs(percentageCollectionOfflineCalculate)}%
                        পূর্বে ({previousCollectionOfflineAmount})
                      </p>
                    ) : (
                      <p className="text-[#22C55E] text-sm">
                        ▲ {Math.abs(percentageCollectionOfflineCalculate)}%
                        পূর্বে ({previousCollectionOfflineAmount})
                      </p>
                    )
                  ) : null}
                </div>
              </div>
            </div>

            <div
              className={`bg-[#1F2937] px-4 py-5 rounded-xl shadow mb-3 space-y-2`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2 gap-4">
                {/* Expense */}
                <div>
                  <p className="text-[#9CA3AF]">অফলাইনের মোট ব্যয়</p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <TbCurrencyTaka />
                    {presentAmount}
                  </h2>
                  {percentageCalculate ? (
                    percentageCalculate < 0 ? (
                      <p className="text-[#22C55E] text-sm">
                        ▼ {Math.abs(percentageCalculate)}% পূর্বে (
                        {previousAmount})
                      </p>
                    ) : (
                      <p className="text-[#EF4444] text-sm">
                        ▲ {Math.abs(percentageCalculate)}% পূর্বে (
                        {previousAmount})
                      </p>
                    )
                  ) : null}
                </div>
                {/* Student Count */}
                <div>
                  <p className="text-[#9CA3AF]">মোট শিক্ষার্থী</p>
                  <h2 className="text-3xl font-bold flex gap-1">
                    <CiUser className="text-white" />
                    {presentStudentCount}
                  </h2>
                  {studentCountPercentage ? (
                    studentCountPercentage < 0 ? (
                      <p className="text-sm text-[#EF4444]">
                        ▼ {Math.abs(studentCountPercentage)}% পূর্বে (
                        {previousStudentCount})
                      </p>
                    ) : (
                      <p className=" text-[#22C55E]  text-sm">
                        ▲ {Math.abs(studentCountPercentage)}% পূর্বে (
                        {previousStudentCount})
                      </p>
                    )
                  ) : null}
                </div>
              </div>
            </div>

            {/* Investment*/}
            <div className="bg-[#1F2937] px-4 py-3 rounded-xl shadow mb-0 space-y-2">
              <div className="py-2 text-center">
                <p className="text-yellow-200">মোট বিনিয়োগ</p>
                <h2 className="text-3xl font-bold flex justify-center gap-1 mt-1">
                  <TbCurrencyTaka className="text-white" />
                  {totalInvestMents}
                </h2>
              </div>
            </div>
          </div>
          {/* right Side */}
          <BubbleChartSection
            expenseByCategory={expenseByCategory}
            collectionByBranch={collectionByBranch}
          />
        </div>

        {/* Table-1 */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-1 text-[#fff]">
          {/* খরচ */}
          <div className="bg-[#1F2937] p-4 rounded-xl shadow flex flex-col">
            <h4 className="mb-2 font-semibold flex items-center justify-between">
              খরচ
              <span>৳ {spendTypeBasedTotalAmount}</span>
            </h4>
            <hr className="my-1" />
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm border-separate border-spacing-y-2">
                <thead className="sticky top-0 bg-[#1F2937] z-10">
                  <tr className="text-[#FEF3C7]">
                    <th className="text-left">ক্যাটাগরি</th>
                    <th className="text-right">টাকা</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseByCategorySorted?.map((el) => (
                    <tr key={el?.expenseTypeId}>
                      <td>{el?.expenseTypeName}</td>
                      <td className="text-right">{el?._sum?.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ব্রাঞ্চের ব্যয় */}
          <div className="bg-[#1F2937] p-4 rounded-xl shadow flex flex-col">
            <h4 className="mb-2 font-semibold flex items-center justify-between">
              ব্রাঞ্চের ব্যয়
              <span>৳ {branchTotalSpendAmount}</span>
            </h4>
            <hr className="my-1" />
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm border-separate border-spacing-y-2">
                <thead className="sticky top-0 bg-[#1F2937] z-10">
                  <tr className="text-[#FEF3C7]">
                    <th className="text-left">ব্রাঞ্চের নাম</th>
                    <th className="text-right">টাকা</th>
                  </tr>
                </thead>
                <tbody>
                  {expenseByBranchesSorted?.map((el) => (
                    <tr key={el?.branchId}>
                      <td>{el?.branchName}</td>
                      <td className="text-right">{el?._sum?.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ব্রাঞ্চের আয় */}
          <div className="bg-[#1F2937] p-4 rounded-xl shadow flex flex-col">
            <h4 className="mb-2 font-semibold flex items-center justify-between">
              ব্রাঞ্চের আয়
              <span>৳ {branchEarnTotalAmount}</span>
            </h4>
            <hr className="my-1" />
            <div className="flex-1 overflow-y-auto">
              <table className="w-full text-sm border-separate border-spacing-y-2">
                <thead className="sticky top-0 bg-[#1F2937] z-10">
                  <tr className="text-[#FEF3C7]">
                    <th className="text-left">ব্রাঞ্চের নাম</th>
                    <th className="text-left">অনলাইন</th>
                    <th className="text-right">অফলাইন</th>
                  </tr>
                </thead>
                <tbody>
                  {collectionByBranchSorted?.map((el) => (
                    <tr key={el?.branchId}>
                      <td>{el?.branchName}</td>
                      <td className="text-left">{el?._sum?.onlineAmount}</td>
                      <td className="text-right">{el?._sum?.offlineAmount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Tables  - 2 */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-3 text-[#fff]">
          {/* Open Invoices */}
          <div className="bg-[#1F2937] py-4 px-6 rounded-xl shadow">
            <h4 className="mb-2 font-semibold flex items-center justify-between">
              কোর্স এনরোলমেন্ট
              <span>👤 {courseEnrollmentTotalStudent}</span>
            </h4>
            <hr className="my-1" />
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-[#FEF3C7]">
                  <th className="text-left">কোর্সের নাম</th>
                  <th style={{ textAlign: "right" }}>শিক্ষার্থী সংখ্যা</th>
                </tr>
              </thead>
              <tbody>
                {collectionsByCoursesStudentSorted?.map((el, idx) => (
                  <tr key={idx}>
                    <td>{el?.productName}</td>
                    <td className="text-right">{el?._count?.tranxId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Overdue Invoices */}
          <div className="bg-[#1F2937] p-4 rounded-xl shadow">
            <h4 className="mb-2 font-semibold flex items-center justify-between">
              ব্রাঞ্চের এনরোলমেন্ট
              <span>👤 {branchEnrollmentTotalStudent}</span>
            </h4>
            <hr className="my-1" />
            <table className="w-full text-sm border-separate border-spacing-y-2">
              <thead>
                <tr className="text-[#FEF3C7]">
                  <th className="text-left">ব্রাঞ্চের নাম</th>
                  <th style={{ textAlign: "right" }}>শিক্ষার্থী সংখ্যা</th>
                </tr>
              </thead>
              <tbody>
                {collectionByBranchStudentSorted?.map((el, idx) => (
                  <tr key={idx}>
                    <td>{el?.branchName}</td>
                    <td className="text-right">{el?._count?.tranxId}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PdfWrapper>
      {/* recent activity logs */}
      {user?.role === "superAdmin" || user?.role === "admin" ? (
        <div className="bg-slate-800 rounded-xl mt-3">
          <div className="p-4 text-center flex justify-center items-center gap-3 sticky top-0">
            <RxActivityLog />
            <p>Recent Activities Log</p>
          </div>
          <ActivityLog query={query} />
        </div>
      ) : null}
    </main>
  );
}
