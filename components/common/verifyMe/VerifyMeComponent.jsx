"use client";
import React, { useRef, useState } from "react";
import ButtonWithoutLinkWeapper from "@/components/ui/ButtonWithoutLinkWraper";
import { useVeryfyUserMutation } from "@/components/redux/services/authApi";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import { setUser } from "@/components/redux/Features/authentication";
import { useDispatch } from "react-redux";
import PersisitorReduxValue from "@/components/redux/Provider/PersistorProvider";
import VerifyPasswordBasedUser from "@/app/verify-me/VerifyPasswordBasedUser";
import SubmitButton from "@/components/ui/SubmitButton";
import Loading from "@/components/Loader/Loading";
import PageBackground from "../pageBackground/PageBackground";

const VerifyMeComponent = () => {
  const searchParams = useSearchParams();
  const inputRefs = useRef([]);
  const router = useRouter();
  const dispatch = useDispatch();
  //RTK Middleware
  const [verifyUser, { isLoading }] = useVeryfyUserMutation();
  //User Identify superAdmin Or Admin
  const role = searchParams.get("user");
  if (!role || role === null) {
    return <Loading />;
  }
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  //Otp Input fields
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    // Move to next if value entered
    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };
  //When backspace Press then triger the handleKey Down
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };
  //Otp based Verify user
  const handleSubmitOtp = async (e) => {
    e.preventDefault();
    const passOrOtp = otp.join("");
    try {
      const resLogin = await verifyUser({
        passOrOtp,
      }).unwrap();
      if (resLogin?.success) {
        const token = resLogin?.data?.authToken || "";
        const decoded = jwtDecode(token);
        const user = {
          email: decoded?.email,
          phone: decoded?.phone,
          branchId: decoded?.branch || null,
          role: decoded?.role,
          uid: decoded?.uid || null,
          iat: decoded?.iat,
        };
        dispatch(
          setUser({
            user: user,
            token,
          })
        );
        toast.success(resLogin?.message);
        router.push(`/${decoded.role}`);
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <PersisitorReduxValue>
      <PageBackground>
        <div className="flex justify-center items-center h-screen">
          {role === "superAdmin" ? (
            <>
              {" "}
              <form
                onSubmit={handleSubmitOtp}
                className="flex flex-col items-center justify-around md:w-[400px] w-[300px] bg-gray-900 shadow-2xl rounded-xl p-5 py-10"
              >
                <div className="text-[20px] font-bold text-white">ওটিপি</div>
                <div className="text-[20px] font-bold text-white">
                  ভেরিফিকেশন কোড
                </div>
                <p className="text-[#A3A3A3] text-sm mt-1 text-center">
                  আপনার ইমেইল এবং মোবাইলে একটা কোড সেন্ড হয়েছে
                </p>
                <div className="mt-2 flex">
                  {otp?.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      type="text"
                      maxLength="1"
                      value={digit}
                      required
                      onChange={(e) => handleChange(e.target.value, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className="w-8 h-8 text-center text-white border-0 border-b-[1.5px] border-[#D2D2D2] mx-2 focus:outline-none focus:border-royalblue"
                    />
                  ))}
                </div>
                <div className="mt-6">
                  <SubmitButton isLoading={isLoading} />
                </div>
              </form>{" "}
            </>
          ) : (
            <VerifyPasswordBasedUser />
          )}
        </div>
      </PageBackground>
    </PersisitorReduxValue>
  );
};
export default VerifyMeComponent;
