"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { toast } from "sonner";
import { useCreateExpenseMutation } from "@/components/redux/services/expenceApi";
import { useGetAllExpenseTypeQuery } from "@/components/redux/services/expenseTypeApi";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import ACSFileInputForm from "@/components/Form/ACSFileInputForm";
import { addExpenseValidationSchema } from "./addExpenseValidationSchema";
import ACSSelectButtonGroup from "@/components/Form/ACSSelectDateGroup";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import { currentUser } from "@/components/redux/Features/authentication";
import { addExpenseSuperAdminValidationSchema } from "./addExpenseValidationSuperAdminSchema";
import { useSelector } from "react-redux";
import { isOneMoreBranch } from "@/components/utlis/isOneMoreBranch";
import { useGetMeQuery } from "@/components/redux/services/authApi";

const AddExpenseComponent = () => {
  const [open, setIsOpen] = useState(false);
  const user = useSelector(currentUser);
  const [resetTrigger, setResetTrigger] = useState(0);
  const { data } = useGetMeQuery();
  const branchInfo = isOneMoreBranch(data);
  const methods = useForm({
    resolver: zodResolver(
      user?.role == "superAdmin" || (user?.role == "admin" && !branchInfo)
        ? addExpenseSuperAdminValidationSchema
        : addExpenseValidationSchema
    ),
  });
  const [addExpense, { isLoading }] = useCreateExpenseMutation();
  const { data: allExpenseTypes = [] } = useGetAllExpenseTypeQuery();
  const { data: branchesDatas = [] } = useGetAllBranchQuery();
  const optionsExpenseTypes = allExpenseTypes?.data?.map((el) => ({
    label: el?.type,
    value: el?.id,
  }));

  const options = branchesDatas?.data?.map((el) => ({
    label: el?.name,
    value: el?.id,
  }));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const onSubmit = async (data) => {
    branchInfo && (data.branch = branchInfo?.id);
    const { files, ...otherFields } = data;
    const formData = new FormData();
    formData.append("data", JSON.stringify(otherFields));
    files?.forEach((file) => {
      formData.append("files", file);
    });
    try {
      const res = await addExpense(formData).unwrap();
      if (res?.success) {
        setIsOpen(false);
        reset();
        setResetTrigger((prev) => prev + 1);
        toast.success(res?.message);
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <AddButton onClick={() => setIsOpen(true)} title={"ব্যয় সংযুক্ত করুন"} />

      <ACSFullScreenDialog
        title={"Add expense"}
        open={open}
        setOpen={setIsOpen}
      >
        <FormProvider {...methods}>
          <FormContainer>
            <Form onSubmit={handleSubmit(onSubmit)} double={false}>
              {user?.role == "superAdmin" ||
              (user?.role == "admin" && !branchInfo) ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <ACSSelectButton
                    label={"ব্রাঞ্চ নির্বাচন করুন"}
                    options={options}
                    register={register("branch")}
                    errors={errors?.branch?.message}
                    placeholder={"ব্রাঞ্চ নির্বাচন করুন"}
                    resetTrigger={resetTrigger}
                  />

                  <ACSSelectButton
                    label={"ব্যয়ের ধরণ"}
                    options={optionsExpenseTypes}
                    register={register("expenseTypeId")}
                    errors={errors?.expenseTypeId?.message}
                    placeholder={"ব্যয়ের ধরণ নির্বাচন করুন"}
                    resetTrigger={resetTrigger}
                  />
                </div>
              ) : (
                <ACSSelectButton
                  label={"ব্যয়ের ধরণ"}
                  options={optionsExpenseTypes}
                  register={register("expenseTypeId")}
                  errors={errors?.expenseTypeId?.message}
                  placeholder={"ব্যয়ের ধরণ নির্বাচন করুন"}
                  resetTrigger={resetTrigger}
                />
              )}

              <ACSSelectButtonGroup
                label="সময়ের ধরণ"
                registerMain={register("frequency")}
                registerSub={register("frequencyValue")}
                errorMain={errors?.frequency?.message}
                errorSub={errors?.frequencyValue?.message}
              />

              <ACSInputForm
                label={"ব্যয়ের পরিমাণ"}
                type={"number"}
                register={register("amount")}
                placeholder={"00000"}
                errors={errors?.amount?.message}
              />

              <ACSFileInputForm
                label={"ইনভয়েস আপলোড"}
                name="files"
                register={register("files")}
                errors={errors?.files?.message}
                resetTrigger={resetTrigger}
              />

              <ACSInputForm
                label={"মন্তব্য/নোট"}
                type={"text"}
                register={register("reasonOfExpense")}
                placeholder={"মন্তব্য লিখুন"}
                errors={errors?.reasonOfExpense?.message}
              />

              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormContainer>
        </FormProvider>
      </ACSFullScreenDialog>
    </>
  );
};

export default AddExpenseComponent;
