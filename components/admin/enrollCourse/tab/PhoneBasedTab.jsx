"use clint";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneNumberValidationSchema } from "./validationTabBased";
import { useGetStudentInfoMutation } from "@/components/redux/services/studentInfoApi";
import { useDispatch } from "react-redux";
import {
  removeStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import { useRouter } from "next/navigation";

const PhoneBasedTab = () => {
  const [getStudentInfo, { isLoading }] = useGetStudentInfoMutation();
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: zodResolver(phoneNumberValidationSchema),
  });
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
      const res = await getStudentInfo({
        type: "phone",
        id: data?.phone,
      }).unwrap();

      if (res?.success) {
        dispatch(removeStudentInfo());
        dispatch(setCurrentStudentInfo({ user: res?.data?.data }));
        router.push("/student-enroll-course");
        toast.success("তথ্য যাচাই করে নিন");
        reset();
      }
    } catch (error) {
      toast.error(error?.data?.message || "দুঃখিত! কোনো তথ্য নেই");
    }
  };
  return (
    <>
      <FormContainer title={"স্টুডেন্টের তথ্য যাচাই করুন"}>
        <Form onSubmit={handleSubmit(onSubmit)} double={true}>
          <ACSInputForm
            label={"মোবাইল নাম্বারঃ"}
            type={"text"}
            register={register("phone")}
            placeholder={"012 XXXXXXXXX"}
            errors={errors?.phone?.message}
          />
          <FormSubmit isLoading={isLoading} />
        </Form>
      </FormContainer>
    </>
  );
};

export default PhoneBasedTab;
