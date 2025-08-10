"use client";
import { useGetAllAchivesCoursesQuery } from "@/components/redux/services/courseAndBranchApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { enrollCourseValidationSchema } from "./courseValidation";
import ACSCustomSelector from "@/components/Form/ACSCustomSelector";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  currentStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import Loading from "@/components/Loader/Loading";
import Image from "next/image";

const CourseInfo = ({ onNext }, ref) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    resetField,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enrollCourseValidationSchema),
  });

  const { data, isLoading } = useGetAllAchivesCoursesQuery();

  const catagoryDatas = data?.data;
  const studentInfo = useSelector(currentStudentInfo);
  const dispatch = useDispatch();
  // Watch selected values
  const catagoryValue = watch("catagory");
  const subCatagoryValue = watch("subCategory");
  const courseValue = watch("course");

  //Already Selected Value
  const alreadySelectCatagory = studentInfo?.enrollCourseInfo?.Category;
  const alreadySelectedSubCatagory = studentInfo?.enrollCourseInfo?.SubCategory;
  const alreadySelectedCourse = studentInfo?.enrollCourseInfo?.productName;

  // Catagory
  const catagory = [...new Set(catagoryDatas?.map((el) => el?.Category))];
  const catagoryOptions = catagory?.map((el) => ({
    label: el,
    value: el,
  }));

  // Sub Catagory
  const filteredSubCategories = catagoryDatas
    ?.filter((el) => el.Category === catagoryValue)
    ?.map((el) => el.SubCategory);
  const subCatagory = [...new Set(filteredSubCategories)];
  const subCatagoryOptions = subCatagory?.map((el) => ({
    label: el,
    value: el,
  }));

  // Course
  const filteredCourses = catagoryDatas
    ?.filter(
      (el) =>
        el.Category === catagoryValue && el?.SubCategory === subCatagoryValue
    )
    ?.map((el) => el.productName);

  const course = [...new Set(filteredCourses)];
  const coursesOptions = course?.map((el) => ({
    label: el,
    value: el,
  }));

  useEffect(() => {
    setValue("subCategory", "");
    setValue("course", "");
  }, [catagoryValue, setValue]);

  useEffect(() => {
    setValue("course", "");
  }, [subCatagoryValue, setValue]);

  const courseSelectedInfo = catagoryDatas?.find(
    (el) =>
      el.Category === catagoryValue &&
      el?.SubCategory === subCatagoryValue &&
      el?.productName === courseValue
  );
  const onSubmit = async (formData) => {
    if (courseSelectedInfo) {
      dispatch(
        setCurrentStudentInfo({
          user: {
            ...studentInfo,
            enrollCourseInfo: { ...courseSelectedInfo },
          },
        })
      );
    }

    if (onNext) onNext();
  };

  useImperativeHandle(ref, () => ({
    triggerSubmit: () => {
      handleSubmit(onSubmit)();
    },
  }));

  const hasSetCategory = useRef(false);
  const hasSetSubCategory = useRef(false);
  const hasSetCourse = useRef(false);
  // Set Catagory once
  useEffect(() => {
    if (!hasSetCategory.current && alreadySelectCatagory) {
      setValue("catagory", alreadySelectCatagory);
      hasSetCategory.current = true;
    }
  }, [alreadySelectCatagory, setValue]);

  // Set SubCategory once after Catagory is set
  useEffect(() => {
    if (
      !hasSetSubCategory.current &&
      alreadySelectedSubCatagory &&
      catagoryValue === alreadySelectCatagory
    ) {
      setValue("subCategory", alreadySelectedSubCatagory);
      hasSetSubCategory.current = true;
    }
  }, [
    catagoryValue,
    alreadySelectCatagory,
    alreadySelectedSubCatagory,
    setValue,
  ]);

  // Set Course once after SubCategory is set
  useEffect(() => {
    if (
      !hasSetCourse.current &&
      alreadySelectedCourse &&
      catagoryValue === alreadySelectCatagory &&
      subCatagoryValue === alreadySelectedSubCatagory
    ) {
      setValue("course", alreadySelectedCourse);
      hasSetCourse.current = true;
    }
  }, [
    catagoryValue,
    subCatagoryValue,
    alreadySelectCatagory,
    alreadySelectedSubCatagory,
    alreadySelectedCourse,
    setValue,
  ]);

  return (
    <>
      {isLoading ? (
        <Loading />
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="px-2 mt-2 mb-4 grid grid-cols-1 items-center justify-items-center"
        >
          <ACSCustomSelector
            label="কোর্স ক্যাটাগরি"
            register={register("catagory")}
            placeholder="ক্যাটাগরি নির্বাচন করুন"
            options={catagoryOptions}
            value={alreadySelectCatagory}
            error={catagoryValue ? null : errors?.catagory?.message}
            onChange={(e) => setValue("catagory", e.target.value)}
          />

          <ACSCustomSelector
            label="কোর্স সাব ক্যাটাগরি"
            register={register("subCategory")}
            placeholder="সাব ক্যাটাগরি নির্বাচন করুন"
            options={subCatagoryOptions}
            value={alreadySelectedSubCatagory}
            error={subCatagoryValue ? null : errors?.subCategory?.message}
            onChange={(e) => setValue("subCategory", e.target.value)}
          />

          <ACSCustomSelector
            label="কোর্স"
            register={register("course")}
            placeholder="কোর্স নির্বাচন করুন"
            value={alreadySelectedCourse}
            options={coursesOptions}
            error={courseValue ? null : errors?.course?.message}
            onChange={(e) => setValue("course", e.target.value)}
          />
        </form>
      )}
      {courseSelectedInfo && (
        <div className="mt-6 bg-gray-900 border border-yellow-500 rounded-xl p-5 shadow-lg text-white transition-all duration-300">
          <div className="flex flex-col md:flex-row gap-4">
            <Image
              src={courseSelectedInfo?.ProductImage}
              alt={courseSelectedInfo?.productFullName}
              width={400}
              height={200}
              unoptimized
              className="w-full md:w-60 h-auto rounded-md border border-yellow-400"
            />
            <div className="flex-1 space-y-2">
              <h2 className="text-xl font-bold text-yellow-400">
                {courseSelectedInfo?.productFullName}
              </h2>
              <p className="text-sm">
                <span className="font-semibold text-yellow-400">
                  কোর্স টাইপ:
                </span>{" "}
                {courseSelectedInfo?.Platform}
              </p>
              <p className="text-sm">
                <span className="font-semibold text-yellow-400">মূল্য:</span>{" "}
                {courseSelectedInfo?.currency_amount
                  ? `${courseSelectedInfo?.currency_amount}৳`
                  : "N/A"}
              </p>
              <a
                href={courseSelectedInfo?.Permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-yellow-400 underline hover:text-yellow-300 transition"
              >
                কোর্স সম্পর্কে বিস্তারিত
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default forwardRef(CourseInfo);
