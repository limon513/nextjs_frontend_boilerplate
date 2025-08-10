"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import moment from "moment";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { useGetActivityLogsQuery } from "@/components/redux/services/activityLogApi";

const ActivityLog = ({ query }) => {
  const [page, setPage] = useState(1);
  const limit = 6;

  const filter = query?.find((el) => el?.filter)?.filter;

  const [logs, setLogs] = useState([]);
  const observerRef = useRef(null);

  const { data, isFetching, isSuccess } = useGetActivityLogsQuery([
    { page, limit, filter },
  ]);
  useEffect(() => {
    if (isSuccess && data?.data?.length > 0) {
      setLogs((prev) => [...prev, ...data.data]);
    }
  }, [data, isSuccess]);

  const hasMore = data?.meta?.hasMore ?? false;

  const lastLogRef = useCallback(
    (node) => {
      if (isFetching) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isFetching, hasMore]
  );

  return (
    <>
      <div className="overflow-y-auto max-h-[70vh] px-2 sm:px-4 py-4">
        <div
          className={`relative ${
            logs?.length > 0 && "border-l-2"
          } border-gray-400 ml-4 sm:ml-6`}
        >
          {logs.length > 0 ? (
            logs.map((log, index) => {
              const isLast = index === logs.length - 1;
              const statusColor =
                log.status === "success"
                  ? "border-green-500"
                  : "border-green-200";

              return (
                <div
                  key={index || log.id}
                  ref={isLast ? lastLogRef : null}
                  className="mb-6 ml-4 flex flex-col sm:flex-row gap-2 sm:gap-4"
                >
                  <div className="absolute -left-3.5 top-2 w-3 h-3 rounded-full bg-white border-2 border-blue-500" />

                  {/* Time block */}
                  <div className="text-xs text-gray-300 w-20 min-w-fit">
                    <div>{moment(log.createdAt).format("hh:mm A")}</div>
                    <div>{moment(log.createdAt).format("DD MMM")}</div>
                  </div>

                  {/* Log content block */}
                  <div
                    className={`flex-1 p-3 sm:p-4 rounded-lg bg-slate-900 border-l-4 ${statusColor}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white truncate">
                        {log.title || "Untitled"}
                      </p>
                      {/* Uncomment this to show status icon
                  {log.status === "success" ? (
                    <FaCheckCircle className="text-green-500 text-base" />
                  ) : (
                    <FaTimesCircle className="text-red-500 text-base" />
                  )} */}
                    </div>
                    <p className="text-sm text-gray-200 mt-1 whitespace-pre-wrap">
                      {log.desc || ""}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-400">
              কোনো অ্যাক্টিভিটি পাওয়া যায়নি
            </div>
          )}

          {isFetching && (
            <div className="text-center py-4 text-gray-400">লোড হচ্ছে...</div>
          )}
        </div>
      </div>
    </>
  );
};

export default ActivityLog;
