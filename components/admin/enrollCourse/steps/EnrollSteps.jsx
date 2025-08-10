"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button, message, Steps, theme } from "antd";
import StudentInfoCheck from "../studentInfo/StudentInfoCheck";
import CourseInfo from "../courseInfo/CourseInfo";
import BranchAndTime from "../branchAndTime/BranchAndTime";
import CheckingInfo from "../checkingInfo/CheckingInfo";
import { useRouter } from "next/navigation";
import {
  currentStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import { useDispatch, useSelector } from "react-redux";
import { currentUser } from "@/components/redux/Features/authentication";
import Loading from "@/components/Loader/Loading";
import PaymentOption from "../paymentOptions/PaymentOption";
import { usePaymentProcessApiMutation } from "@/components/redux/services/courseAndBranchApi";
import { toast } from "sonner";

const EnrollSteps = () => {
  const { token } = theme.useToken();
  const [current, setCurrent] = useState(0);
  const courseFormRef = useRef();
  const [paymentProcessing, { isLoading }] = usePaymentProcessApiMutation();

  //rederict
  const router = useRouter();
  const studentInfo = useSelector(currentStudentInfo);
  const user = useSelector(currentUser);
  const dispatch = useDispatch();
  useEffect(() => {
    if (studentInfo === null || Object.keys(studentInfo || {})?.length === 0) {
      router.push(`/${user?.role}/enroll-course`);
    }
  }, [studentInfo, user?.role, router]);

  if (studentInfo === undefined) {
    return <Loading />;
  }
  if (studentInfo === null || Object.keys(studentInfo).length === 0) {
    return null;
  }

  //sending Data
  const studentData = {
    BatchId: studentInfo?.batch?.id,
    BranchId: studentInfo?.branch?.id,
    BranchName: studentInfo?.branch?.text,
    HSC: studentInfo?.HSC,
    Institution: studentInfo?.Institution,
    cus_email: studentInfo?.Email,
    cus_name: studentInfo?.Name,
    productId: studentInfo?.enrollCourseInfo?.productId,
    s_uid: studentInfo?.uid,
    userPhone: studentInfo?.Phone,
    CourseType: studentInfo?.enrollCourseInfo?.Platform,
  };
  const next = async () => {
    if (current === 1) {
      courseFormRef.current?.triggerSubmit();
    } else if (current === 2) {
      courseFormRef.current?.triggerSubmit();
    } else if (current === 3) {
      try {
        const res = await paymentProcessing(studentData).unwrap();
        if (!isLoading && res?.success) {
          if (studentInfo?.payment) {
            delete studentInfo?.payment;
          }
          dispatch(
            setCurrentStudentInfo({
              user: {
                ...studentInfo,
                payment: {
                  ...res?.data,
                },
              },
            })
          );
          setCurrent(current + 1);
        }
      } catch (error) {
        if (error?.status === 404) {
          toast.error(error?.data?.message);
        } else {
          toast.error("দুঃখিত! সমস্যা হয়েছে পেমেন্ট অপশনের");
        }
      }
    } else {
      setCurrent(current + 1);
    }
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const steps = [
    {
      title: "স্টুডেন্টের তথ্য",
      content: <StudentInfoCheck />,
    },
    {
      title: "কোর্সের তথ্য",
      content: (
        <CourseInfo
          ref={courseFormRef}
          onNext={() => {
            setCurrent((prev) => prev + 1);
          }}
        />
      ),
    },
    {
      title: "ব্রাঞ্চ এবং সময়",
      content: (
        <BranchAndTime
          ref={courseFormRef}
          onNext={() => {
            setCurrent((prev) => prev + 1);
          }}
        />
      ),
    },
    {
      title: "রিভিও করুন",
      content: <CheckingInfo />,
    },
    {
      title: "পেমেন্ট অপশন",
      content: <PaymentOption />,
    },
  ];

  const items = steps?.map((item) => ({ key: item.title, title: item.title }));
  const contentStyle = {
    color: token.colorTextTertiary,
    backgroundColor: token.colorFillAlter,
    marginTop: 16,
    padding: 8,
  };

  return (
    <div className="px-4 py-2">
      <Steps current={current} items={items} />
      <div style={contentStyle} className="border rounded-xl">
        {steps[current].content}
      </div>
      <div style={{ marginTop: 24 }} className="flex justify-end mr-3">
        {current > 0 && (
          <Button
            style={{ margin: "0 8px" }}
            onClick={prev}
            disabled={isLoading ? true : false}
          >
            ফিরে যান
          </Button>
        )}
        {current < steps.length - 1 && (
          <Button
            type="primary"
            onClick={next}
            disabled={isLoading ? true : false}
          >
            {isLoading ? "অপেক্ষা করুন" : "এগিয়ে যান"}
          </Button>
        )}
        {current === steps.length - 1 && (
          <Button
            type="primary"
            disabled
            onClick={() => message.success("Processing complete!")}
          >
            সম্পূর্ণ
          </Button>
        )}
      </div>
    </div>
  );
};

export default EnrollSteps;
