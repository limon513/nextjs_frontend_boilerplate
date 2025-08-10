"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { toast } from "sonner";
import { jwtDecode } from "jwt-decode";
import {
  removeUser,
  setUser,
} from "@/components/redux/Features/authentication";
import { onTimePasswordChangeValidationSchema } from "../verify-me/validation";
import { useChangePasswordMutation } from "@/components/redux/services/authApi";

const FirstLoginChangePassword = () => {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const methods = useForm({
    resolver: zodResolver(onTimePasswordChangeValidationSchema),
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
      const res = await changePassword(data).unwrap();
      if (res?.success) {
        dispatch(removeUser);
        toast.success("Please Login First");
        reset();
        router.push(`/`);
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <div className="flex h-screen justify-center items-center">
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <p className="my-2 text-sm text-green-600 font-bold">
              Please change your on time password
            </p>
            <ACSInputForm
              label={"New Password"}
              type={"password"}
              register={register("newPassword")}
              placeholder={"********"}
              errors={errors?.newPassword?.message}
            />
            <FormSubmit isLoading={isLoading} />
          </Form>
        </FormContainer>
      </div>
    </>
  );
};

export default FirstLoginChangePassword;
