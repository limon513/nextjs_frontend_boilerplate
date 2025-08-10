"use client";
import {
  useGetAllAchivesCoursesQuery,
  useGetAllBranchCourseQuery,
  useGetAllCourseBranchQuery,
} from "@/components/redux/services/courseAndBranchApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import ACSCustomSelector from "@/components/Form/ACSCustomSelector";
import { forwardRef, useEffect, useImperativeHandle } from "react";
import { branchAndTimeValidationSchema } from "./branchAndTimeValidationSchema";
import { useDispatch, useSelector } from "react-redux";
import Loading from "@/components/Loader/Loading";
import {
  currentStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import Image from "next/image";
import { useRef } from "react";

const BranchAndTime = ({ onNext }, ref) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(branchAndTimeValidationSchema),
  });

  //Redux Value get
  const dispatch = useDispatch();
  const studentInfoAndNewCourse = useSelector(currentStudentInfo);

  //Value
  const branch = watch("branch");
  const scheduleValue = watch("schedule");
  const productId = studentInfoAndNewCourse?.enrollCourseInfo?.productId;

  //Already Selected
  const alreadySelectedBranch = studentInfoAndNewCourse?.branch?.text;
  const alreadySelectedBranchSchedule = studentInfoAndNewCourse?.batch?.text;

  //Rtk Query Based Value Getting
  const { data: branchList, isLoading } = useGetAllCourseBranchQuery([
    {
      productId,
    },
  ]);

  //Query
  const branchScheduleQuery = [
    {
      branchId: branch,
    },
    {
      productId,
    },
  ];

  const { data: branchSchedule } =
    useGetAllBranchCourseQuery(branchScheduleQuery);

  //Rtk Queary Value
  const branchLists = branchList?.data?.branchList;
  const branchScheduleTime = branchSchedule?.data?.batchList;

  //Schedule Options
  const schedule = branchScheduleTime?.map((el) => ({
    label: `${el?.text}    (${el?.students} / ${el?.max})`,
    value: el?.id,
    disabled: el?.disabled,
  }));

  //Branch Options
  const branchOptions = [
    ...new Set(
      branchLists?.map((el) => ({
        label: el?.text,
        value: el?.id,
      }))
    ),
  ];

  //WHen Select brnach Then Call Schedule
  useEffect(() => {
    setValue("schedule", "");
  }, [branch, setValue]);

  const branchInfo = branchLists?.find((el) => el?.id === branch);
  const batchScheduleInfo = branchScheduleTime?.find(
    (el) => el?.id === scheduleValue
  );

  //Submission Data
  const onSubmit = async () => {
    if (branch && scheduleValue) {
      dispatch(
        setCurrentStudentInfo({
          user: {
            ...studentInfoAndNewCourse,
            batch: { ...batchScheduleInfo },
            branch: { ...branchInfo },
          },
        })
      );
    }
    if (onNext) onNext();
  };

  //Trigur Form Submit
  useImperativeHandle(ref, () => ({
    triggerSubmit: () => {
      handleSubmit(onSubmit)();
    },
  }));

  const enrollInfo = studentInfoAndNewCourse?.enrollCourseInfo;

  const hasSetBranch = useRef(false);
  const hasSetSchedule = useRef(false);
  //Selected Branch
  useEffect(() => {
    if (
      !hasSetBranch.current &&
      alreadySelectedBranch &&
      branchOptions?.length > 0
    ) {
      const matched = branchOptions.find(
        (b) => b.label === alreadySelectedBranch
      );
      if (matched) {
        setValue("branch", matched.value);
        hasSetBranch.current = true;
      }
    }
  }, [alreadySelectedBranch, branchOptions, setValue]);

  // Selected Schedule
  useEffect(() => {
    if (
      !hasSetSchedule.current &&
      alreadySelectedBranchSchedule &&
      schedule?.length > 0 &&
      branch
    ) {
      const matched = schedule.find((s) =>
        s.label.includes(alreadySelectedBranchSchedule)
      );
      if (matched) {
        setValue("schedule", matched.value);
        hasSetSchedule.current = true;
      }
    }
  }, [branch, alreadySelectedBranchSchedule, schedule, setValue]);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2 mb-4">
          <form onSubmit={handleSubmit(onSubmit)} className="px-2">
            <ACSCustomSelector
              label="ব্রাঞ্চ"
              register={register("branch")}
              placeholder="ব্রাঞ্চ নির্বাচন করুন"
              options={branchOptions}
              error={branch ? null : errors?.branch?.message}
              onChange={(e) => setValue("branch", e.target.value)}
            />
            <ACSCustomSelector
              label="সিডিউল"
              register={register("schedule")}
              placeholder="সিডিউল নির্বাচন করুন"
              options={schedule}
              error={scheduleValue ? null : errors?.schedule?.message}
              onChange={(e) => setValue("schedule", e.target.value)}
            />
          </form>
          <div className="z-50 flex w-full rounded-xl overflow-hidden mt-2 shadow-xl animate-slide-in min-h-[96px]">
            {/* SVG Bar - Full height */}
            <svg
              className="h-full w-4 flex-shrink-0"
              viewBox="0 0 16 96"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d="M 8 0 
         Q 4 4.8, 8 9.6 
         T 8 19.2 
         Q 4 24, 8 28.8 
         T 8 38.4 
         Q 4 43.2, 8 48 
         T 8 57.6 
         Q 4 62.4, 8 67.2 
         T 8 76.8 
         Q 4 81.6, 8 86.4 
         T 8 96 
         L 0 96 
         L 0 0 
         Z"
                fill="#66cdaa"
                stroke="#66cdaa"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>

            {/* Text Content */}
            <div className="px-4 py-3 flex-1 overflow-hidden">
              <p className="text-lg font-bold text-gray-700 leading-snug truncate">
                স্টুডেন্টের মূল্যঃ {enrollInfo?.currency_amount}৳
              </p>
              <p className="text-lg font-bold text-gray-700 leading-snug truncate mt-4">
                o2o কমিশনঃ {enrollInfo?.Platinum}৳
              </p>
              <p className="text-lg font-bold text-gray-700 leading-snug truncate mt-4">
                পেমেন্টঃ{" "}
                {Number(enrollInfo?.currency_amount) -
                  Number(enrollInfo?.Platinum)}
                ৳
              </p>
            </div>
          </div>
        </div>
      )}
      {branchInfo && batchScheduleInfo && (
        <div className="mt-6 bg-gray-900 border border-yellow-500 rounded-xl p-5 shadow-lg text-white transition-all duration-300">
          <div className="flex flex-col md:flex-row gap-4">
            <Image
              src={branchInfo?.photo}
              alt={branchInfo?.text}
              width={400}
              height={200}
              unoptimized
              className="w-full md:w-60 h-auto rounded-md border border-yellow-400"
            />
            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-bold text-yellow-400">
                {branchInfo?.text}
              </h2>
              <p className="text-sm mb-4">
                <span className="font-semibold text-yellow-400">
                  {branchInfo?.address}
                </span>{" "}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-2">
                <div>
                  <p className="text-gray-300">সময়ঃ</p>
                  <p className="font-medium">{batchScheduleInfo?.time}</p>
                </div>
                <div>
                  <p className="text-gray-300">আসন সংখ্যাঃ</p>
                  <p className="font-medium">{batchScheduleInfo?.max}</p>
                </div>

                <div>
                  <p className="text-gray-300">এনরোলঃ</p>
                  <p className="font-medium">{batchScheduleInfo?.students}</p>
                </div>

                <div>
                  <p className="text-gray-300">আসন বাকিঃ</p>
                  <p className="font-medium text-yellow-400">
                    {batchScheduleInfo.leftCapacity}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default forwardRef(BranchAndTime);
