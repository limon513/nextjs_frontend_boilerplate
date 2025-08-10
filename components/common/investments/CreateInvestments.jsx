// "use client";
// import { Form, FormContainer, FormSubmit } from "@/components/Form";
// import ACSInputForm from "@/components/Form/ACSInputForm";
// import { zodResolver } from "@hookform/resolvers/zod";
// import React, { useEffect, useMemo, useState } from "react";
// import { FormProvider, useForm } from "react-hook-form";
// import { toast } from "sonner";
// import AddButton from "@/components/ui/AddButton";
// import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
// import { createInvestmentsValidationSchema } from "./investmentsValidation";
// import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";
// import ACSMultipuleSelector from "@/components/Form/ACSMultipuleSelection";
// import {
//   useCreateInvestmentsMutation,
//   useGetAllInvestmentsQuery,
//   useGetSingleInvestmentsQuery,
// } from "@/components/redux/services/investmentsApi";
// import ACSFileInputForm from "@/components/Form/ACSFileInputForm";
// import { Tooltip } from "antd";
// import { CiCircleInfo } from "react-icons/ci";
// import ACSSelectSearch from "@/components/Form/ACSSelectForm";
// import ACSRadioButton from "@/components/Form/ACSRadioForm";

// const CreateInvestments = () => {
//   const [open, setIsOpen] = useState(false);
//   const { data: branches = [], isLoading: loadingBranches } =
//     useGetAllBranchQuery();
//   const [resetTrigger, setResetTrigger] = useState(0);
//   //branch
//   const [selectBranch, setSelectBranch] = useState("");
//   const query = useMemo(() => {
//     if (!selectBranch) return undefined;
//     return { id: selectBranch };
//   }, [selectBranch]);

//   const {
//     data: investments,
//     isLoading: loadingInvestMents,
//     isFetching: fatchingInvestMents,
//   } = useGetSingleInvestmentsQuery(query, {
//     skip: !query,
//   });

//   const maxWithdrawLimit =
//     Number(investments?.meta?.PresentAmount?._sum?.amount) || 0;
//   const investmentsType = [
//     {
//       label: "জমা",
//       value: "1",
//     },
//     {
//       label: "উত্তোলন",
//       value: "2",
//     },
//   ];

//   const [CreateInvestmentApi, { isLoading }] = useCreateInvestmentsMutation();
//   const methods = useForm({
//     resolver: zodResolver(createInvestmentsValidationSchema(maxWithdrawLimit)),
//     defaultValues: {
//       investmentType: "1",
//     },
//   });
//   const {
//     register,
//     handleSubmit,
//     reset,
//     watch,
//     formState: { errors },
//   } = methods;

//   const branchesOptions = branches?.data?.map((el) => ({
//     label: el?.name,
//     value: el?.id,
//   }));

//   //Send Data to the Server
//   const onSubmit = async (data) => {
//     // const { files, ...otherFields } = data;
//     const { files, investmentType, amount, ...otherFields } = data;

//     // Make branch single value
//     otherFields.branch = data?.branch?.[0];

//     // Convert to negative if withdrawal and amount is positive
//     const numericAmount = parseFloat(amount);
//     if (investmentType === "2") {
//       if (!amount || numericAmount > 0) {
//         otherFields.amount = -Math.abs(numericAmount || 0);
//       } else {
//         otherFields.amount = numericAmount.toString();
//       }
//     } else {
//       otherFields.amount = numericAmount.toString();
//     }
//     const formData = new FormData();
//     formData.append("data", JSON.stringify(otherFields));
//     files?.forEach((file) => {
//       formData.append("files", file);
//     });
//     try {
//       const res = await CreateInvestmentApi(formData).unwrap();
//       if (res?.success) {
//         toast.success(res?.message);
//         setResetTrigger((prev) => prev + 1);
//         reset();
//       }
//     } catch (error) {
//       toast.error(error?.data?.message);
//     }
//   };

//   useEffect(() => {
//     const selectedBranch = watch("branch")?.[0];
//     if (selectedBranch) {
//       setSelectBranch(selectedBranch);
//     }
//   }, [watch("branch")]);
//   return (
//     <>
//       <AddButton onClick={() => setIsOpen(() => true)} title={"বিনিয়োগ করুন"} />
//       <ACSFullScreenDialog
//         title={"Create investments"}
//         open={open}
//         setOpen={setIsOpen}
//       >
//         <FormContainer>
//           <FormProvider {...methods}>
//             <Form onSubmit={handleSubmit(onSubmit)} double={true}>
//               <div className="mt-2">
//                 <ACSMultipuleSelector
//                   label={"ব্রাঞ্চ নির্বাচন করুন"}
//                   options={branchesOptions}
//                   register={register("branch")}
//                   errors={errors?.branch?.message}
//                   placeholder={"ব্রাঞ্চ সিলেক্ট করুন"}
//                   multipule={false}
//                 />
//               </div>
//               <div className="my-2">
//                 <ACSRadioButton
//                   label={"বিনিয়োগের ধরন নির্বাচন করুন"}
//                   options={investmentsType}
//                   register={register("investmentType")}
//                   errors={errors?.investmentType?.message}
//                   placeholder={"বিনিয়োগের ধরন নির্বাচন করুন"}
//                 />
//               </div>
//               {!loadingInvestMents && !fatchingInvestMents ? (
//                 <div className="mt-4">
//                   <ACSInputForm
//                     label={
//                       <>
//                         <div className="flex items-center gap-1">
//                           অর্থের পরিমাণ{" "}
//                           {maxWithdrawLimit ? (
//                             <>সর্বোচ্চ উত্তোলন যোগ্য অর্থ {maxWithdrawLimit}</>
//                           ) : null}
//                           {/* <Tooltip
//                           title={
//                             <div className="text-sm leading-snug p-1 space-y-4">
//                               <p>
//                                 ▸ ধনাত্মক (পজিটিভ) মান প্রদান করলে সেটি বিনিয়োগ{" "}
//                                 <b>বাড়ানো</b> হিসেবে গণ্য হবে।
//                               </p>
//                               <p>
//                                 ▸ ঋণাত্মক (নেগেটিভ) মান প্রদান করলে সেটি বিনিয়োগ{" "}
//                                 <b>কমানো</b> হিসেবে বিবেচিত হবে।
//                               </p>
//                               <div className="mt-2">
//                                 <p>
//                                   🔸 <b>উদাহরণ:</b>
//                                 </p>
//                                 <p>
//                                   • <code>৫০০০</code> → বিনিয়োগ <b>বাড়ানো</b>{" "}
//                                   হয়েছে
//                                 </p>
//                                 <p>
//                                   • <code>-২০০০</code> → বিনিয়োগ <b>কমানো</b>{" "}
//                                   হয়েছে
//                                 </p>
//                               </div>
//                             </div>
//                           }
//                         >
//                           <CiCircleInfo className="text-yellow-500 cursor-pointer ml-1" />
//                         </Tooltip> */}
//                         </div>
//                       </>
//                     }
//                     // label={"বিনিয়োগের পরিমাণ"}
//                     type={"amount"}
//                     register={register("amount")}
//                     placeholder={"অর্থের পরিমাণ লিখুন"}
//                     errors={errors?.amount?.message}
//                   />
//                 </div>
//               ) : null}

//               <div className="mt-4">
//                 <ACSFileInputForm
//                   label={"লিখিত প্রমাণের ছবি"}
//                   name="files"
//                   register={register("files")}
//                   errors={errors?.files?.message}
//                   resetTrigger={resetTrigger}
//                 />
//               </div>
//               <div className="mt-4">
//                 <ACSInputForm
//                   label={"মন্তব্য"}
//                   type={"remarks"}
//                   register={register("remarks")}
//                   placeholder={"মন্তব্য লিখুন"}
//                   errors={errors?.remarks?.message}
//                 />
//               </div>
//               <FormSubmit isLoading={isLoading} />
//             </Form>
//           </FormProvider>
//         </FormContainer>
//       </ACSFullScreenDialog>
//     </>
//   );
// };

// export default CreateInvestments;

"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { useGetAllBranchQuery } from "@/components/redux/services/branchApi";

import {
  useCreateInvestmentsMutation,
  useGetSingleInvestmentsQuery,
} from "@/components/redux/services/investmentsApi";

import { Form, FormContainer, FormSubmit } from "@/components/Form";
import AddButton from "@/components/ui/AddButton";
import ACSFullScreenDialog from "@/components/ui/Modals/FullScreenDialog";
import ACSInputForm from "@/components/Form/ACSInputForm";
import ACSFileInputForm from "@/components/Form/ACSFileInputForm";
import ACSMultipuleSelector from "@/components/Form/ACSMultipuleSelection";
import ACSRadioButton from "@/components/Form/ACSRadioForm";
import { createInvestmentsValidationSchema } from "./investmentsValidation";

const CreateInvestments = () => {
  const [open, setOpen] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [selectedBranchId, setSelectedBranchId] = useState("");
  const [selectedInvestmentType, setSelectedInvestmentType] = useState("");

  const { data: branches = [], isLoading: loadingBranches } =
    useGetAllBranchQuery();
  const { data: investmentInfo, isLoading: loadingInvestment } =
    useGetSingleInvestmentsQuery(
      selectedBranchId ? { id: selectedBranchId } : undefined,
      { skip: !selectedBranchId }
    );

  const maxWithdrawLimit = Number(investmentInfo?.data || 0) || 0;

  const schema = useMemo(
    () => createInvestmentsValidationSchema(maxWithdrawLimit),
    [maxWithdrawLimit]
  );
  const methods = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      investmentType: "1",
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = methods;

  // Branch options
  const branchesOptions = branches?.data?.map((el) => ({
    label: el?.name,
    value: el?.id,
  }));

  // Investment type options
  const investmentTypes = [
    { label: "জমা", value: "1" },
    { label: "উত্তোলন", value: "2" },
  ];

  // API for Create
  const [createInvestment, { isLoading }] = useCreateInvestmentsMutation();
  // Handle Branch Selection
  useEffect(() => {
    const selected = watch("branch")?.[0];
    if (selected) {
      setSelectedBranchId(selected);
    }
  }, [watch("branch")]);

  // Handle investment selection
  useEffect(() => {
    const investMentType = watch("investmentType");
    if (investMentType) {
      setSelectedInvestmentType(() => investMentType.toString());
    }
  }, [watch("investmentType")]);

  // Submit handler
  const onSubmit = async (data) => {
    const { files, investmentType, amount, ...rest } = data;
    rest.branch = data.branch[0];

    const numericAmount = parseFloat(amount);
    rest.amount =
      investmentType === "2"
        ? (-Math.abs(numericAmount)).toString()
        : numericAmount.toString();

    const formData = new FormData();
    formData.append("data", JSON.stringify(rest));
    files.forEach((file) => formData.append("files", file));

    try {
      const res = await createInvestment(formData).unwrap();
      if (res?.success) {
        toast.success(res.message);
        reset();
        setResetTrigger((prev) => prev + 1);
        setOpen(false);
      }
    } catch (error) {
      toast.error(error?.data?.message || "সার্ভারে সমস্যা হয়েছে");
    }
  };
  return (
    <>
      <AddButton onClick={() => setOpen(true)} title="বিনিয়োগ করুন" />
      <ACSFullScreenDialog
        title="বিনিয়োগ যোগ করুন"
        open={open}
        setOpen={setOpen}
      >
        <FormContainer>
          <FormProvider {...methods}>
            <Form onSubmit={handleSubmit(onSubmit)} double>
              <div className="my-2">
                <ACSMultipuleSelector
                  label="ব্রাঞ্চ নির্বাচন করুন"
                  options={branchesOptions}
                  register={register("branch")}
                  errors={errors.branch?.message}
                  multipule={false}
                />
              </div>
              <div className="my-2">
                <ACSRadioButton
                  label="বিনিয়োগের ধরন"
                  options={investmentTypes}
                  register={register("investmentType")}
                  errors={errors.investmentType?.message}
                />
              </div>
              {!loadingInvestment && selectedBranchId && (
                <div className="my-2">
                  <ACSInputForm
                    label={``}
                    type="amount"
                    register={register("amount")}
                    placeholder={
                      selectedInvestmentType == "2" && maxWithdrawLimit >= 0
                        ? `এখানে অর্থের পরিমাণ লিখুন (সর্বোচ্চ উত্তোলনযোগ্য: ${maxWithdrawLimit} টাকা)`
                        : "এখানে অর্থের পরিমাণ লিখুন "
                    }
                    errors={errors.amount?.message}
                  />
                </div>
              )}
              <div className="my-2">
                <ACSFileInputForm
                  label="লিখিত প্রমাণের ছবি"
                  name="files"
                  register={register("files")}
                  errors={errors.files?.message}
                  resetTrigger={resetTrigger}
                />
              </div>
              <div className="my-2">
                <ACSInputForm
                  label="মন্তব্য"
                  type="remarks"
                  register={register("remarks")}
                  placeholder="মন্তব্য লিখুন"
                  errors={errors.remarks?.message}
                />
              </div>
              <FormSubmit isLoading={isLoading} />
            </Form>
          </FormProvider>
        </FormContainer>
      </ACSFullScreenDialog>
    </>
  );
};

export default CreateInvestments;
