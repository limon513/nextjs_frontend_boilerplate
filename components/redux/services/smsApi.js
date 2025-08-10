// import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
// import { tagTypesValue } from "../tagTypes";
// import baseApi from "./baseApi";

// const SMSService = baseApi.injectEndpoints({
//   overrideExisting: true,
//   endpoints: (builder) => ({
//     getSmsHistory: builder.query({
//       query: (queryParams) => {
//         const url = quearyUrlGenerator("/external/sms", queryParams);
//         return {
//           url,
//           method: "GET",
//         };
//       },
//       providesTags: [tagTypesValue.SMS, tagTypesValue.SEND_MESSAGE],
//     }),
//   }),
// });

// export const { useGetSmsHistoryQuery } = SMSService;

// export default SMSService;
