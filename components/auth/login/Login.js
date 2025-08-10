"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginValidationSchema } from "./validation";
import { toast } from "sonner";
import { useUserLoginMutation } from "@/components/redux/services/authApi";
import { useRouter } from "next/navigation";
import PersisitorReduxValue from "@/components/redux/Provider/PersistorProvider";
import PageBackground from "@/components/common/pageBackground/PageBackground";

export default function LoginComponent() {
  const methods = useForm({
    resolver: zodResolver(loginValidationSchema),
  });
  const [userLogin, { isLoading }] = useUserLoginMutation();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const resLogin = await userLogin({
        emailOrPhone: data?.emailOrPhone,
      }).unwrap();

      if (resLogin?.success) {
        router.push(`/verify-me?user=${resLogin?.meta?.role}`);
        toast.success(resLogin?.message);
        reset();
      }
    } catch (error) {
      toast.error(
        error?.data?.message || "দুঃখিত! ইমেইল অথবা মোবাইল নাম্বার ভুল হয়েছে"
      );
    }
  };
  return (
    <PersisitorReduxValue>
      <PageBackground>
        <div className="flex justify-center items-center h-screen">
          <FormContainer title={"ম্যানেজমেন্ট অ্যাপে লগইন করুন"}>
            <Form onSubmit={handleSubmit(onSubmit)} double={true}>
              <ACSInputForm
                label={"ইমেইল অথবা মোবাইল নাম্বার"}
                type={"text"}
                register={register("emailOrPhone")}
                placeholder={"ইমেইল অথবা ফোন নাম্বার লিখুন"}
                errors={errors?.emailOrPhone?.message}
              />
              <a
                target="_blank"
                href={"https://link.acsadmission.com/manageraccount"}
                className="text-yellow-200 cursor-pointer text-xs underline"
              >
                সাইন-আপ করুন
              </a>
              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormContainer>
        </div>
      </PageBackground>
    </PersisitorReduxValue>
  );
}
