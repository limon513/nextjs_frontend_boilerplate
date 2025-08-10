"use clint";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { rollNumberValidationSchema } from "./validationTabBased";
import { useGetStudentInfoMutation } from "@/components/redux/services/studentInfoApi";
import { useDispatch } from "react-redux";
import {
  removeStudentInfo,
  setCurrentStudentInfo,
} from "@/components/redux/Features/studentInfoData";
import { useRouter } from "next/navigation";

const RollBasedTab = () => {
  const [getStudentInfo, { isLoading }] = useGetStudentInfoMutation();
  const dispatch = useDispatch();
  const methods = useForm({
    resolver: zodResolver(rollNumberValidationSchema),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const router = useRouter();
  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const res = await getStudentInfo({
        type: "roll",
        id: data?.roll,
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
            label={"রোল নাম্বারঃ"}
            type={"number"}
            register={register("roll")}
            placeholder={"XXXXXX"}
            errors={errors?.roll?.message}
          />
          <FormSubmit isLoading={isLoading} />
        </Form>
      </FormContainer>
    </>
  );
};

export default RollBasedTab;
