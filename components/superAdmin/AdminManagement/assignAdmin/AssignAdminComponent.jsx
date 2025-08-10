"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import React, { useState, useEffect, useMemo } from "react";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import {
  useAssignAdminMutation,
  useGetAllUnAssignedAdminQuery,
  useGetSingleAdminBasedBranchQuery,
} from "@/components/redux/services/adminManagementApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { assignAdminValidationSchema } from "./assignAdminValidationSchema";
import ACSMultipuleSelector from "@/components/Form/ACSMultipuleSelection";

const AssignAdminComponent = () => {
  const [open, setIsOpen] = useState(false);
  const methods = useForm({
    resolver: zodResolver(assignAdminValidationSchema),
  });

  const {
    control,
    setValue,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  const selectedAdminId = useWatch({ control, name: "newAdminId" });

  const { data: adminlists = [], refetch } = useGetAllUnAssignedAdminQuery();

  const {
    data: adminBranches = [],
    isLoading: loadingAdminBranches,
    refetch: afterSubmitAssignAdminRefetch,
  } = useGetSingleAdminBasedBranchQuery(
    { id: selectedAdminId },
    { skip: !selectedAdminId }
  );

  const [addAdminIntoBranch, { isLoading }] = useAssignAdminMutation();

  const optionsAdmins = adminlists?.data?.map((el) => ({
    label: `${el?.name} (+88${el?.phone})`,
    value: el?.id,
    isOwner: el?.isOwner,
  }));

  const availableBranchOptions = adminBranches?.data?.map((el) => ({
    label: `${el?.name} ${
      el?.owner ? `owner(${el?.owner})` : el?.admin ? `admin(${el?.admin})` : ""
    }`,
    value: el?.branchId,
    disabled: false,
  }));

  const selectedAdmin = useMemo(() => {
    return optionsAdmins?.find((admin) => admin.value === selectedAdminId);
  }, [selectedAdminId, optionsAdmins]);

  const isOwner = selectedAdmin?.isOwner ?? false;

  // Reset branch selection with default values on admin change
  useEffect(() => {
    if (selectedAdminId) {
      const defaultBranches = adminBranches?.data
        ?.filter((b) => b.flag)
        ?.map((b) => b.branchId);

      setValue("branch", defaultBranches ?? []);
    }
  }, [selectedAdminId, adminBranches, setValue]);

  const onSubmit = async (data) => {
    try {
      const res = await addAdminIntoBranch(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        setIsOpen(false);
        refetch();
        afterSubmitAssignAdminRefetch();
        reset();
      }
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };

  return (
    <>
      <AddButton
        onClick={() => setIsOpen(true)}
        title={"ব্রাঞ্চে ম্যানেজার যুক্ত করুন"}
      />
      <ACSFullScreenDialog
        title={"Assign admin into Branch"}
        open={open}
        setOpen={setIsOpen}
      >
        <FormProvider {...methods}>
          <FormContainer>
            <Form onSubmit={handleSubmit(onSubmit)} double={true}>
              <div>
                <ACSSelectButton
                  label={"ম্যানেজার নির্বাচন করুন"}
                  options={optionsAdmins}
                  register={register("newAdminId")}
                  errors={errors?.newAdminId?.message}
                  placeholder={"সিলেক্ট ম্যানেজার"}
                />
              </div>
              <div className="my-5">
                <ACSMultipuleSelector
                  label={"ব্রাঞ্চ নির্বাচন করুন"}
                  options={availableBranchOptions}
                  register={register("branch")}
                  errors={errors?.branch?.message}
                  placeholder={"ব্রাঞ্চ সিলেক্ট করুন"}
                  multipule={true}
                  disabled={!selectedAdminId || loadingAdminBranches}
                />
              </div>
              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormContainer>
        </FormProvider>
      </ACSFullScreenDialog>
    </>
  );
};

export default AssignAdminComponent;
