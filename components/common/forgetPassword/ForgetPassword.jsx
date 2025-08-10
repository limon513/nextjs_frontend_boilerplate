"use client";
import { useForgetPasswordMutation } from "@/components/redux/services/authApi";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { toast } from "sonner";
import { forgetPasswordValidationSchema } from "./forgetPasswordValidationSchema";
import PageBackground from "../pageBackground/PageBackground";
import { useRouter } from "next/navigation";

const ForgetPasswordComponent = () => {
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const methods = useForm({
    resolver: zodResolver(forgetPasswordValidationSchema),
  });
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Password Based verify user
  const onSubmit = async (data) => {
    try {
      const res = await forgetPassword(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        reset();
        router.push("/");
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <PageBackground>
        <div className="flex justify-center items-center h-screen">
          <FormContainer title={"অ্যাকাউন্ট পুনরুদ্ধার করুন"}>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <ACSInputForm
                label={"Email"}
                type={"email"}
                register={register("email")}
                placeholder={"abc@example.com"}
                errors={errors?.email?.message}
              />
              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormContainer>
        </div>
      </PageBackground>
    </>
  );
};

export default ForgetPasswordComponent;
