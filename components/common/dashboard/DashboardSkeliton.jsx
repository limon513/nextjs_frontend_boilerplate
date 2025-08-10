"use client";

import { TbCurrencyTaka } from "react-icons/tb";

export default function DashboardComponentSkeleton() {
  return (
    <main className="min-h-screen text-white animate-pulse">
      {/* Filters Skeleton */}
      <div className="bg-gray-800 p-2 px-4 mb-2 rounded-md">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="w-40 h-10 bg-gray-700 rounded-md"></div>
          <div className="w-40 h-10 bg-gray-700 rounded-md"></div>
        </div>
      </div>

      {/* Summary Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 space-y-3">
          {[1, 2, 3].map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-800 p-4 rounded-xl shadow space-y-3"
            >
              <div className="h-4 w-1/4 bg-gray-700 rounded"></div>
              <div className="flex items-center gap-2">
                <TbCurrencyTaka className="text-3xl text-gray-600" />
                <div className="h-6 w-20 bg-gray-700 rounded"></div>
              </div>
              <div className="h-4 w-1/2 bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>

        {/* Chart Skeletons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:col-span-8 h-full">
          {[1, 2].map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-800 p-6 rounded-xl shadow space-y-4"
            >
              <div className="h-5 bg-gray-700 rounded w-1/3"></div>
              <div className="flex items-center justify-center h-[250px]">
                <div className="w-[200px] h-[200px] rounded-full bg-gray-700"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tables Skeleton */}
      <section className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((_, idx) => (
          <div
            key={idx}
            className="bg-gray-800 p-4 rounded-xl shadow space-y-4"
          >
            <div className="h-4 w-2/3 bg-gray-700 rounded"></div>
            <hr className="my-1 border-gray-700" />
            <div className="space-y-2">
              {[1, 2, 3].map((__, rowIdx) => (
                <div
                  key={rowIdx}
                  className="flex justify-between text-sm gap-2"
                >
                  <div className="w-1/3 h-4 bg-gray-700 rounded"></div>
                  <div className="w-1/5 h-4 bg-gray-700 rounded"></div>
                  {idx === 2 && (
                    <div className="w-1/5 h-4 bg-gray-700 rounded"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
