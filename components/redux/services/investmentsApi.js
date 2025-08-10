import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const InvestmentApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //create Investments
    createInvestments: builder.mutation({
      query: (data) => ({
        url: "/investment",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.INVESTMENTS],
    }),
    //update Investments
    updateInvestments: builder.mutation({
      query: ({ id, body }) => ({
        url: `/investment/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypesValue.INVESTMENTS],
    }),

    //Delete Investments
    deleteInvestments: builder.mutation({
      query: ({ id }) => ({
        url: `/investment/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypesValue.INVESTMENTS],
    }),

    //get all Investments
    getAllInvestments: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/investment", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.INVESTMENTS],
    }),
    //get Singe Investments
    getSingleInvestments: builder.query({
      query: ({ id }) => ({
        url: `/investment/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypesValue.INVESTMENTS],
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateInvestmentsMutation,
  useUpdateInvestmentsMutation,
  useDeleteInvestmentsMutation,
  useGetAllInvestmentsQuery,
  useGetSingleInvestmentsQuery,
} = InvestmentApiServices;
export default InvestmentApiServices;
