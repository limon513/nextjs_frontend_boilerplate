"use client";
import { useChangePasswordMutation } from "@/components/redux/services/authApi";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { toast } from "sonner";
import { changePasswordValidationSchema } from "./changePasswordValidationSchema";

const ChangePasswordComponent = () => {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const methods = useForm({
    resolver: zodResolver(changePasswordValidationSchema),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      const res = await changePassword(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        router.push("/");
        reset();
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <FormContainer title={"পাসওয়ার্ড পরিবর্তন করুন"}>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <ACSInputForm
            label={"পুরাতন পাসওয়ার্ড"}
            type={"password"}
            register={register("oldPassword")}
            placeholder={"*******"}
            errors={errors?.oldPassword?.message}
          />
          <ACSInputForm
            label={"নতুন পাসওয়ার্ড"}
            type={"password"}
            register={register("newPassword")}
            placeholder={"*******"}
            errors={errors?.newPassword?.message}
          />
          <FormSubmit isLoading={isLoading} />
        </Form>
      </FormContainer>
    </>
  );
};

export default ChangePasswordComponent;
