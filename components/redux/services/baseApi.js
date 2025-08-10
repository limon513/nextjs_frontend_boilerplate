import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { tagTypesArrays } from "../tagTypes";
import { enviromentVerible } from "../../config/envConfig";
import { axiosBaseQuery } from "@/components/helpers/axios/axiosBaseQuery";

//Headers Setup For all Quearies
const baseQuery = axiosBaseQuery({
  baseUrl: `${enviromentVerible.backendUrl}`,
});
// const baseQuery = fetchBaseQuery({
//   baseUrl: `${enviromentVerible.backendUrl}`,
//   credentials: "include",
//   prepareHeaders: (headers, { getState }) => {
//     const token = getState()?.auth?.token;
//     if (token) {
//       headers.set("x-access-token", `${token}`);
//     }
//     return headers;
//   },
// });

//Base Api Setup
const baseApi = createApi({
  reducerPath: "api",
  baseQuery,
  endpoints: () => ({}),
  tagTypes: tagTypesArrays,
});

export default baseApi;
