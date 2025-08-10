"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { useCreateExpenseTypeMutation } from "@/components/redux/services/expenseTypeApi";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import React, { useState } from "react";
import { createExpenseTypeValidationSchema } from "./validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const CreateExpenseTypeComponent = () => {
  const [open, setIsOpen] = useState(false);
  const methods = useForm({
    resolver: zodResolver(createExpenseTypeValidationSchema),
  });
  const [addExpenseType, { isLoading }] = useCreateExpenseTypeMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const res = await addExpenseType(data).unwrap();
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
        title={"ব্যয়ের ক্যাটাগরি যুক্ত করুন"}
      />
      <ACSFullScreenDialog
        title={"Create Expense Type"}
        open={open}
        setOpen={setIsOpen}
      >
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)} double={true}>
            <div>
              <ACSInputForm
                label={"ব্যয়ের ক্যাটাগরি"}
                type={"text"}
                register={register("type")}
                placeholder={"ক্যাটাগরির নাম লিখুন"}
                errors={errors?.type?.message}
              />
            </div>
            <FormSubmit isLoading={isLoading} />
          </Form>
        </FormContainer>
      </ACSFullScreenDialog>
    </>
  );
};

export default CreateExpenseTypeComponent;
