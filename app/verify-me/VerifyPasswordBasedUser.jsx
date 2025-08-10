"use client";
import { useVeryfyUserMutation } from "@/components/redux/services/authApi";
import React from "react";
import { useForm } from "react-hook-form";
import { passOrOtpValidationSchema } from "./validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import { setUser } from "@/components/redux/Features/authentication";
import Link from "next/link";
import PageBackground from "@/components/common/pageBackground/PageBackground";

const VerifyPasswordBasedUser = () => {
  const [verifyUser, { isLoading }] = useVeryfyUserMutation();
  const methods = useForm({
    resolver: zodResolver(passOrOtpValidationSchema),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const router = useRouter();
  const dispatch = useDispatch();

  //Password Based verify user
  const onSubmit = async (data) => {
    try {
      const resLogin = await verifyUser({
        passOrOtp: data?.passOrOtp,
      }).unwrap();
      if (resLogin?.success) {
        if (resLogin?.data?.newLogin) {
          const token = resLogin?.data?.authToken || "";
          const decoded = jwtDecode(token);
          const user = {
            email: decoded?.email,
            phone: decoded?.phone,
            branchId: decoded?.branch || null,
            role: decoded?.role,
            uid: decoded?.uid,
            iat: decoded?.iat,
          };
          dispatch(
            setUser({
              user,
              token,
            })
          );
          toast.success("Change your one time password");
          router.push("/first-login");
        } else if (!resLogin?.data?.newLogin) {
          const token = resLogin?.data?.authToken || "";
          const decoded = jwtDecode(token);
          const user = {
            email: decoded?.email,
            phone: decoded?.phone,
            branchId: decoded?.branch || null,
            role: decoded?.role,
            uid: decoded?.uid,
            iat: decoded?.iat,
          };

          dispatch(
            setUser({
              user: user,
              token,
            })
          );
          toast.success(resLogin?.message);
          reset();
          router.push(`/${decoded.role}`);
        }
      }
    } catch (error) {
      toast.error(error?.data?.message || "পাসওয়ার্ড অথবা ওটিপি সঠিক নয়");
    }
  };

  return (
    <>
      <PageBackground>
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <ACSInputForm
              label={"পাসওয়ার্ড"}
              type={"password"}
              register={register("passOrOtp")}
              placeholder={"********"}
              errors={errors?.passOrOtp?.message}
            />
            <Link
              href={"/forget-password"}
              className="text-yellow-200 cursor-pointer text-xs"
            >
              পাসওয়ার্ড ভুলে গিয়েছেন ?
            </Link>
            <FormSubmit isLoading={isLoading} />
          </Form>
        </FormContainer>
      </PageBackground>
    </>
  );
};

export default VerifyPasswordBasedUser;
