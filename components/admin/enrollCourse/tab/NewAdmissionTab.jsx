"use clint";
import React, { useEffect, useState } from "react";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { admitNewStudentValidationSchema } from "./validationTabBased";
import StudentInfoCheck from "../studentInfo/StudentInfoCheck";
import {
  useCreateStudentMutation,
  useGetStudentInfoMutation,
} from "@/components/redux/services/studentInfoApi";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import {
  removeStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import { getHSCYearOptions } from "./tabUtils";

const NewAdmissionTab = () => {
  const [open, setIsOpen] = useState(false);
  const [admitNewStudent, { isLoading }] = useCreateStudentMutation();
  const [getStudentInfo, { isLoading: getStudentInfoLoading }] =
    useGetStudentInfoMutation();

  const router = useRouter();
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: zodResolver(admitNewStudentValidationSchema),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const hscOptions = getHSCYearOptions();

  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const res = await admitNewStudent({
        name: data?.name,
        phone: data?.phone,
        email: data?.email,
        hsc: data?.hsc,
        institution: data?.institution,
      }).unwrap();
      if (res?.success) {
        const url = res?.data?.Payment;
        const params = new URLSearchParams(url.split("?")[1]);
        const phone = params.get("phone");
        const resStudentInfo = await getStudentInfo({
          type: "phone",
          id: phone,
        }).unwrap();
        if (resStudentInfo?.success) {
          dispatch(removeStudentInfo());
          dispatch(setCurrentStudentInfo({ user: resStudentInfo?.data?.data }));
          router.push("/student-enroll-course");
          toast.success("তথ্য যাচাই করে নিন");
          reset();
        }
      }
    } catch (error) {
      toast.error(error?.data?.message || "দুঃখিত! কোনো সমস্যা হয়েছে");
    }
  };
  return (
    <>
      <FormProvider {...methods}>
        <FormContainer title={"নতুন স্টুডেন্ট ভর্তি করুন"}>
          <Form onSubmit={handleSubmit(onSubmit)} double={true}>
            <ACSInputForm
              label={"নাম"}
              type={"text"}
              register={register("name")}
              placeholder={"এখানে লিখুন..."}
              errors={errors?.name?.message}
            />
            <ACSInputForm
              label={"মোবাইল নাম্বার"}
              type={"text"}
              register={register("phone")}
              placeholder={"012xxxxxxxx"}
              errors={errors?.phone?.message}
            />
            <ACSInputForm
              label={"ই-মেইল"}
              type={"text"}
              register={register("email")}
              placeholder={"ইমেইল লিখুন..."}
              errors={errors?.email?.message}
            />
            <ACSSelectButton
              label={"এইচএসসি ব্যাচ নির্বাচন করুন"}
              options={hscOptions}
              register={register("hsc")}
              placeholder={"--ব্যাচ নির্বাচন করুন--"}
              errors={errors?.hsc?.message}
            />
            <ACSInputForm
              label={"কলেজ"}
              type={"text"}
              register={register("institution")}
              placeholder={"কলেজের নাম লিখুন..."}
              errors={errors?.institution?.message}
            />
            <FormSubmit isLoading={isLoading || getStudentInfoLoading} />
          </Form>
        </FormContainer>
      </FormProvider>
      {/* <StudentInfoCheck open={open} setIsOpen={setIsOpen} /> */}
    </>
  );
};

export default NewAdmissionTab;
