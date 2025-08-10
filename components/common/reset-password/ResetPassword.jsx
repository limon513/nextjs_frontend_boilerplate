"use client";
import { useResetPasswordMutation } from "@/components/redux/services/authApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { toast } from "sonner";
import { resetPasswordValidationSchema } from "./resetPasswordValidationSchema";
import { jwtDecode } from "jwt-decode";
import PageBackground from "../pageBackground/PageBackground";

const ResetPasswordComponent = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("user") || "";
  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const methods = useForm({
    resolver: zodResolver(resetPasswordValidationSchema),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const router = useRouter();
  const decoded = jwtDecode(token) || "";
  //Password Based verify user
  const onSubmit = async (data) => {
    //Add email
    data.email = decoded?.email;

    try {
      const res = await resetPassword(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        router.push(`/`);
        reset();
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <PageBackground>
        <div className="flex justify-center items-center h-screen">
          <FormContainer title={"Reset Your Password"}>
            <Form onSubmit={handleSubmit(onSubmit)}>
              <ACSInputForm
                label={"New Password"}
                type={"password"}
                register={register("newPassword")}
                placeholder={"*******"}
                errors={errors?.newPassword?.message}
              />
              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormContainer>
        </div>
      </PageBackground>
    </>
  );
};

export default ResetPasswordComponent;
