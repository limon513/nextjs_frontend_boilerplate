"use client";
import { Form, FormContainer, FormSubmit } from "@/components/Form";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
import ACSSelectButton from "@/components/Form/ACSSelectForm";
import {
  useAssignAdminMutation,
  useGetAllAdminQuery,
  useGetAllBranchAdminsQuery,
  useGetAllUnAssignedAdminQuery,
} from "@/components/redux/services/adminManagementApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { assignAdminValidationSchema } from "@/components/superAdmin/AdminManagement/assignAdmin/assignAdminValidationSchema";

const FirstLoginPasswordBasedLogin = () => {
  const [open, setIsOpen] = useState(false);
  const methods = useForm({
    resolver: zodResolver(assignAdminValidationSchema),
  });
  const { data: branchesDatas = [] } = useGetAllBranchQuery();

  const { data: adminlists = [] } = useGetAllUnAssignedAdminQuery();

  const [addAdminIntoBranch, { isLoading }] = useAssignAdminMutation();

  const options = branchesDatas?.data?.map((el) => ({
    label: el?.name,
    value: el?.id,
  }));

  const optionsAdmins = adminlists?.data?.map((el) => ({
    label: el?.name,
    value: el?.id,
  }));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;
  //Send Data to the Server
  const onSubmit = async (data) => {
    try {
      const res = await addAdminIntoBranch(data).unwrap();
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
      <AddButton onClick={() => setIsOpen(() => true)} title={"Assign Admin"} />
      <ACSFullScreenDialog
        title={"Assign admin into Branch"}
        open={open}
        setOpen={setIsOpen}
      >
        <FormContainer>
          <Form onSubmit={handleSubmit(onSubmit)} double={true}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
              <div>
                <ACSSelectButton
                  label={"Select Admin"}
                  options={optionsAdmins}
                  register={register("newAdminId")}
                  errors={errors?.newAdminId?.message}
                  placeholder={"Select Admin"}
                />
              </div>
              <div>
                <ACSSelectButton
                  label={"Select Branch"}
                  options={options}
                  register={register("branchId")}
                  errors={errors?.branchId?.message}
                  placeholder={"Select Branch"}
                />
              </div>
            </div>
            <FormSubmit isLoading={isLoading} />
          </Form>
        </FormContainer>
      </ACSFullScreenDialog>
    </>
  );
};

export default FirstLoginPasswordBasedLogin;
