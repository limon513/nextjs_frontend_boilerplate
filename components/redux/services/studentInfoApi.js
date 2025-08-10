import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const studentInfoServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //get Student Api
    getStudentInfo: builder.mutation({
      query: (data) => ({
        url: "/external/o2o-student",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.STUDENT_INFO],
    }),
    //new student admit
    createStudent: builder.mutation({
      query: (data) => ({
        url: "/external/admit-student",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.STUDENT_INFO],
    }),

    //Send Message
    sendSms: builder.mutation({
      query: (data) => ({
        url: "/external/sms",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.SEND_MESSAGE],
    }),

    //Get Sms History
    getSmsHistory: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/external/sms", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.SEND_MESSAGE],
    }),

    //Send Draft
    sendSmsDraft: builder.mutation({
      query: (data) => ({
        url: "/external/draft",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.SAVE_DRAFT],
    }),
    //get all Draft
    getAllDraft: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/external/draft", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.SAVE_DRAFT],
    }),
  }),
});

export const {
  useGetStudentInfoMutation,
  useCreateStudentMutation,
  useGetSmsHistoryQuery,
  useSendSmsMutation,
  useSendSmsDraftMutation,
  useGetAllDraftQuery,
} = studentInfoServices;
export default studentInfoServices;
