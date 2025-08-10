"use client";
import Loading from "@/components/Loader/Loading";
import { useGetSmsHistoryQuery } from "@/components/redux/services/studentInfoApi";
import moment from "moment";
import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const SMSHistory = ({
  isLoading,
  smsHistory,
  error,
  messages,
  setMessages,
  isFetching,
  page,
  setPage,
}) => {
  const observerRef = useRef(null);
  const hasMoreRef = useRef(true);
  const expandedRef = useRef({});
  const smsDatas = smsHistory?.data || [];

  const newMessages =
    smsDatas?.map((el, index) => ({
      id: el.id || index,
      title: el?.phone,
      content: el?.content,
      status: el?.status,
      time: moment(el?.createdAt).fromNow(),
    })) || [];

  const hasMore = smsHistory?.meta?.hasMore;

  useEffect(() => {
    hasMoreRef.current = hasMore;
  }, [hasMore]);

  useEffect(() => {
    if (newMessages.length > 0) {
      setMessages((prev) => [...prev, ...newMessages]);
    }
  }, [smsHistory]);

  const lastMessageRef = useCallback(
    (node) => {
      if (isFetching) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMoreRef.current) {
          setPage((prev) => prev + 1);
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isFetching]
  );

  const toggleExpand = (id) => {
    expandedRef.current[id] = !expandedRef.current[id];
    setMessages((prev) => [...prev]);
  };

  const getDelay = (index) => {
    const delays = ["150ms", "300ms", "450ms", "600ms"];
    return delays[Math.min(index, delays.length - 1)];
  };

  if (isLoading && page === 1) return <Loading />;
  if (error)
    return (
      <div className="text-center text-red-500">
        দুঃখিত, এসএমএস লোড করতে সমস্যা হচ্ছে
      </div>
    );

  return (
    <div className="text-black w-full h-full flex flex-col">
      <h1 className="pl-2 mt-5">এসএমএস হিস্টোরিঃ</h1>
      <div className="w-full bg-white shadow-lg rounded-xl px-2 flex-1 overflow-y-auto">
        <div className="space-y-4 h-full">
          {messages?.length > 0 ? (
            messages?.map((message, index) => {
              const isLast = index === messages.length - 1;
              const isExpanded = expandedRef.current[message.id] || false;

              return (
                <div
                  key={message.id + index}
                  ref={isLast ? lastMessageRef : null}
                  onClick={() => toggleExpand(message.id)}
                  className={`group border border-opacity-10 border-black rounded-lg
    p-4 w-full flex gap-4 shadow-sm hover:shadow-md transition-all duration-200
    cursor-pointer min-h-[80px] bg-white hover:bg-indigo-50`}
                  style={{
                    animationDelay: getDelay(index),
                    animationFillMode: "forwards",
                    height: isExpanded ? "auto" : "80px",
                    overflow: isExpanded ? "visible" : "hidden",
                  }}
                >
                  {message.status === "success" ? (
                    <div className="w-2 rounded-md bg-green-500 flex-shrink-0"></div>
                  ) : (
                    <div className="w-2 rounded-md bg-red-500 flex-shrink-0"></div>
                  )}

                  <div className="flex-1 min-w-0 overflow-hidden">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold truncate">
                        {message.title || "Unknown"}
                      </h3>
                      {message.status === "success" ? (
                        <FaCheckCircle className="text-green-500 text-lg" />
                      ) : (
                        <FaTimesCircle className="text-red-500 text-lg" />
                      )}
                    </div>

                    <div className="text-left">
                      <span className="text-sm text-gray-400">
                        {message.time || "Just now"}
                      </span>
                    </div>

                    <p
                      className={`mt-2 text-sm text-gray-700 transition-all`}
                      style={{
                        display: "-webkit-box",
                        WebkitBoxOrient: "vertical",
                        WebkitLineClamp: isExpanded ? "none" : 2,
                        overflow: "hidden",
                      }}
                    >
                      {message.content || "No content"}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center py-4">কোন এস এম এস পাওয়া যায়নি</div>
            </div>
          )}
        </div>

        {isFetching && page > 1 && (
          <div className="text-center text-gray-500 py-2">অপেক্ষা করুন...</div>
        )}
      </div>
    </div>
  );
};

export default memo(SMSHistory);
