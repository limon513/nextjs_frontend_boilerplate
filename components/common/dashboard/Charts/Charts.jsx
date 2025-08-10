"use client";

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend as ChartLegend,
} from "chart.js";
import { useMemo } from "react";

ChartJS.register(ArcElement, Tooltip, ChartLegend);

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00bcd4"];

const NoDataVisual = () => (
  <div className="flex flex-col items-center justify-center text-gray-400">
    <svg
      width="96"
      height="96"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-gray-500 mb-2"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <line x1="8" y1="16" x2="8" y2="10" />
      <line x1="12" y1="16" x2="12" y2="7" />
      <line x1="16" y1="16" x2="16" y2="13" />
      <line x1="4" y1="4" x2="20" y2="20" strokeWidth="2" />
    </svg>
    <span className="text-sm text-gray-400">কোনো ডেটা পাওয়া যায়নি</span>
  </div>
);

export default function BubbleChartSection({
  expenseByCategory = [],
  collectionByBranch = [],
}) {
  const expenseChartData = useMemo(() => {
    if (!expenseByCategory.length) return null;
    return {
      labels: expenseByCategory?.map((el) => el?.expenseTypeName),
      datasets: [
        {
          data: expenseByCategory?.map((el) => Number(el?._sum?.amount)),
          backgroundColor: COLORS,
          borderWidth: 1,
        },
      ],
    };
  }, [expenseByCategory]);

  const collectionChartData = useMemo(() => {
    if (!collectionByBranch.length) return null;
    return {
      labels: collectionByBranch?.map((el) => el?.branchName),
      datasets: [
        {
          data: collectionByBranch?.map(
            (el) =>
              Number(el?._sum?.onlineAmount) + Number(el?._sum?.offlineAmount)
          ),
          backgroundColor: COLORS,
          borderWidth: 1,
        },
      ],
    };
  }, [collectionByBranch]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#fff",
          font: {
            size: 12,
          },
          boxWidth: 12,
        },
      },
      // tooltip: {
      //   borderColor: "#ccc",
      //   borderWidth: 1,
      // },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const dataset = tooltipItem?.dataset;
            const total = dataset?.data?.reduce((acc, value) => acc + value, 0);
            const currentValue = dataset?.data[tooltipItem.dataIndex];
            const percentage = ((currentValue / total) * 100).toFixed(1);
            return `${currentValue} টাকা (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:col-span-7 text-[#fff] h-full w-full">
      {/* Expenses by Category */}
      <div className="bg-[#1F2937] px-3 py-3 rounded-xl shadow w-full">
        <h3 className="font-medium text-[#fff]">বিভিন্ন খাতে ব্যয়</h3>
        <div className="flex justify-center items-center h-full">
          {expenseChartData ? (
            <div className="flex justify-center items-center aspect-square w-full mx-auto">
              <Pie data={expenseChartData} options={chartOptions} />
            </div>
          ) : (
            <NoDataVisual />
          )}
        </div>
      </div>

      {/* Income by Branch */}
      <div className="bg-[#1F2937] px-3 py-3 rounded-xl shadow w-full">
        <h3 className="font-medium text-[#fff] mb-4">ব্রাঞ্চের আয়</h3>
        <div className="flex justify-center items-center h-full">
          {collectionChartData ? (
            <div className="flex justify-center items-center aspect-square w-full mx-auto">
              <Pie data={collectionChartData} options={chartOptions} />
            </div>
          ) : (
            <NoDataVisual />
          )}
        </div>
      </div>
    </div>
  );
}
