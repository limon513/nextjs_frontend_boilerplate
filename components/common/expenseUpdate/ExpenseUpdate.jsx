"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import React, { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { toast } from "sonner";
import {
  useGetSingleExpenseQuery,
  useUpdateExpenseMutation,
} from "@/components/redux/services/expenceApi";
import { useGetAllExpenseTypeQuery } from "@/components/redux/services/expenseTypeApi";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import ACSFileInputForm from "@/components/Form/ACSFileInputForm";
import ACSSelectButtonGroup from "@/components/Form/ACSSelectDateGroup";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import { currentUser } from "@/components/redux/Features/authentication";
import { useSelector } from "react-redux";
import { updateExpenseAdminValidationSchema } from "./expenseValidationSchema";
import { updateExpenseSuperAdminValidationSchema } from "./expenseValidationSchemaSuperAdmin";
import Loading from "@/components/Loader/Loading";
import { useRouter } from "next/navigation";
import BackButton from "@/components/ui/BackButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";

const ExpenseUpdate = ({
  editedRecord,
  setEditModalIsOpen,
  editModalIsOpen,
}) => {
  const user = useSelector(currentUser);
  const { data, isLoading } = useGetSingleExpenseQuery({
    id: editedRecord?.id,
  });
  const expenseData = data?.data;

  //Default value
  const defaultValues = useMemo(
    () => ({
      amount: expenseData?.amount,
      branchId: expenseData?.branch?.id,
      expenseTypeId: expenseData?.expenseType?.id,
      frequency: expenseData?.frequency,
      frequencyValue: expenseData?.frequencyValue,
      reasonOfExpense: expenseData?.reasonOfExpense,
    }),
    [data?.data, isLoading]
  );

  const methods = useForm({
    defaultValues,
    resolver: zodResolver(
      user?.role === "superAdmin"
        ? updateExpenseSuperAdminValidationSchema
        : updateExpenseAdminValidationSchema
    ),
  });

  useEffect(() => {
    if (editModalIsOpen && data?.data) {
      methods.reset(defaultValues);
    }
  }, [editModalIsOpen, data?.data, defaultValues, methods]);

  const { data: allExpenseTypes = [] } = useGetAllExpenseTypeQuery();
  const { data: branchesDatas = [] } = useGetAllBranchQuery();
  const [updateExpense, { isLoading: updateLoader }] =
    useUpdateExpenseMutation();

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
    const { files, ...otherFields } = data;
    const formData = new FormData();
    formData.append("data", JSON.stringify(otherFields));
    files?.forEach((file) => {
      formData.append("files", file);
    });
    try {
      const res = await updateExpense({
        id: expenseData?.id,
        body: formData,
      }).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        setEditModalIsOpen(false);
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  useEffect(() => {
    if (expenseData) {
      methods.reset(defaultValues);
    }
  }, [expenseData, methods]);

  return (
    <>
      <ACSFullScreenDialog
        open={editModalIsOpen}
        setOpen={setEditModalIsOpen}
        title={"খরচ অপডেট করুন"}
      >
        <FormProvider {...methods}>
          <FormContainer title={"ব্যয় আপডেট করুন"}>
            <Form onSubmit={handleSubmit(onSubmit)} double={false}>
              <ACSSelectButtonGroup
                label="সময়ের ধরণ"
                registerMain={register("frequency")}
                registerSub={register("frequencyValue")}
                errorMain={errors?.frequency?.message}
                errorSub={errors?.frequencyValue?.message}
              />
              {user?.role === "superAdmin" ? (
                <div className="my-4">
                  <ACSSelectButton
                    label={"ব্যয়ের ধরণ"}
                    options={optionsExpenseTypes}
                    register={register("expenseTypeId")}
                    errors={errors?.expenseTypeId?.message}
                    placeholder={"ব্যয়ের ধরণ নির্বাচন করুন"}
                  />
                </div>
              ) : (
                <ACSSelectButton
                  label={"ব্যয়ের ধরণ"}
                  options={optionsExpenseTypes}
                  register={register("expenseTypeId")}
                  errors={errors?.expenseTypeId?.message}
                  placeholder={"ব্যয়ের ধরণ নির্বাচন করুন"}
                />
              )}
              <ACSInputForm
                label={"ব্যয়ের পরিমাণ"}
                type={"number"}
                register={register("amount")}
                placeholder={"00000"}
                errors={errors?.amount?.message}
              />

              <ACSFileInputForm
                label={"আরও ইনভয়েস যুক্ত করুন "}
                name="files"
                register={register("files")}
                errors={errors?.files?.message}
              />

              <ACSInputForm
                label={"মন্তব্য/নোট"}
                type={"text"}
                register={register("reasonOfExpense")}
                placeholder={"মন্তব্য লিখুন"}
                errors={errors?.reasonOfExpense?.message}
              />

              <FormSubmit isLoading={updateLoader} />
            </Form>
          </FormContainer>
        </FormProvider>
      </ACSFullScreenDialog>
    </>
  );
};

export default ExpenseUpdate;
