import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const InvestmentApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //create Investment
    createInvestment: builder.mutation({
      query: (data) => ({
        url: "/investment",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.INVESTMENT],
    }),

    //get all Investment
    getAllInvestment: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/investment", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.INVESTMENT],
    }),
  }),
  overrideExisting: true,
});

export const { useCreateInvestmentMutation, useGetAllInvestmentQuery } =
  InvestmentApiServices;
export default InvestmentApiServices;
