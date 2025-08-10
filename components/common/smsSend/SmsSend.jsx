"use client";
import { Form } from "@/components/Form";
import ACSInputForm from "@/components/Form/ACSInputForm";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useState } from "react";
import ACSSmsTextAreaForm from "@/components/Form/ACSSmsTextAreaForm";
import { sendSmsValidationSchema } from "./smsSendValidation";
import {
  useGetSmsHistoryQuery,
  useSendSmsMutation,
} from "@/components/redux/services/studentInfoApi";
import SMSHistory from "./SMSHistory";

const SmsSend = () => {
  const [drafsValue, setDrafsValue] = useState("");
  const [page, setPage] = useState(1);
  const [messages, setMessages] = useState([]);
  const methods = useForm({
    resolver: zodResolver(sendSmsValidationSchema),
  });

  const [sendSmsBackend, { isLoading }] = useSendSmsMutation();

  const limit = 5;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  const {
    data: smsHistory,
    isFetching,
    isLoading: loadingSmsHistory,
    refetch,
    error,
  } = useGetSmsHistoryQuery([{ page, limit }]);

  const onSubmit = async (data) => {
    try {
      const res = await sendSmsBackend(data).unwrap();
      if (res?.success) {
        toast.success(res?.message);
        reset();
        refetch();
        setDrafsValue("");
      }
    } catch (error) {
      toast.error(error?.data?.message || "দুঃখিত! ম্যাসেজটি সেন্ড হয় নি");
    }
  };

  return (
    <div className="bg-gray-100 flex items-stretch p-2 md:p-5 lg:p-20 overflow-hidden relative z-10">
      <div className="flex-1 min-h-full max-w-6xl mx-auto rounded-3xl bg-white shadow-xl p-3 md:p-8 text-gray-800 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-6 h-full">
          {/* Form Column - Now matches history height */}
          <div className="col-span-8 h-full">
            <div className="bg-white rounded-xl shadow-sm p-4 h-full flex flex-col">
              <Form onSubmit={handleSubmit(onSubmit)} double={true}>
                <ACSInputForm
                  label={"মোবাইল নাম্বারঃ"}
                  type={"text"}
                  register={register("phone")}
                  placeholder={"017100000000"}
                  className={"bg-white placeholder:text-gray-400 text-gray-600"}
                  errors={errors?.phone?.message}
                />
                <ACSSmsTextAreaForm
                  label={"ম্যাসেজঃ"}
                  type={"text"}
                  register={register("content")}
                  placeholder={"ম্যাসেজ লিখুন"}
                  className={"bg-white placeholder:text-gray-400 text-gray-600"}
                  drafsValue={drafsValue}
                  setDrafsValue={setDrafsValue}
                  errors={errors?.content?.message}
                />
                <div className="group flex justify-end mt-4">
                  <button
                    type="submit"
                    className="bg-white text-black rounded-full text-[17px] font-semibold py-2 px-8 border border-black transition-all duration-300 group-hover:-translate-y-1 group-hover:-translate-x-0.5 group-hover:shadow-[2px_5px_0_0_black] active:translate-y-0.5 active:translate-x-0.5 active:shadow-none"
                  >
                    {isLoading ? "সেন্ডিং..." : "সেন্ড ম্যাসেজ"}
                  </button>
                </div>
              </Form>
            </div>
          </div>

          {/* SMS History Column */}
          <div className="col-span-4  h-[420px]">
            <SMSHistory
              smsHistory={smsHistory}
              isFetching={isFetching}
              isLoading={loadingSmsHistory}
              error={error}
              page={page}
              setPage={setPage}
              messages={messages}
              setMessages={setMessages}
            />
          </div>
        </div>
      </div>
      <div className="w-32 md:w-64 h-96 md:h-full bg-gray-200 bg-opacity-20 absolute -top-64 md:-top-96 right-20 md:right-32 rounded-full pointer-events-none -rotate-45 transform -z-10"></div>
      <div className="w-56 h-full bg-gray-200 bg-opacity-10 absolute -bottom-80 -z-10 left-44 rounded-full pointer-events-none -rotate-45 transform"></div>
    </div>
  );
};

export default SmsSend;
