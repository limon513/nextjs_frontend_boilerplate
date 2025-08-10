"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { useCreateAdminMutation } from "@/components/redux/services/adminManagementApi";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { createAdminValidationSchema } from "./validation";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";

const CreateAdminComponent = () => {
  const [open, setIsOpen] = useState(false);
  const [createAdminApi, { isLoading }] = useCreateAdminMutation();
  const methods = useForm({
    resolver: zodResolver(createAdminValidationSchema),
  });
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const res = await createAdminApi(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        reset();
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };
  return (
    <>
      <AddButton
        onClick={() => setIsOpen(() => true)}
        title={"ব্রাঞ্চ ম্যানেজারের আইডি খুলুন"}
      />
      <ACSFullScreenDialog
        title={"Create Admin"}
        open={open}
        setOpen={setIsOpen}
      >
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)} double={true}>
            <div>
              <ACSInputForm
                label={"ম্যানেজারের নাম"}
                type={"text"}
                register={register("name")}
                placeholder={"নাম লিখুন"}
                errors={errors?.name?.message}
              />
            </div>
            <div className="mt-2">
              <ACSInputForm
                label={"ম্যানেজারের ইমেইল"}
                type={"Email"}
                register={register("email")}
                placeholder={"ইমেইল লিখুন"}
                errors={errors?.email?.message}
              />
            </div>
            <div className="mt-2">
              <ACSInputForm
                label={"ম্যানেজারের নাম্বার"}
                type={"phone"}
                register={register("phone")}
                placeholder={"মোবাইল নাম্বার লিখুন"}
                errors={errors?.phone?.message}
              />
            </div>
            <FormSubmit isLoading={isLoading} />
          </Form>
        </FormContainer>
      </ACSFullScreenDialog>
    </>
  );
};

export default CreateAdminComponent;
