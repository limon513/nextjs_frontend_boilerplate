import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const ExpenseApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //create Expense
    createExpense: builder.mutation({
      query: (data) => ({
        url: "/expense",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.EXPENSE],
    }),
    //update Expense
    updateExpense: builder.mutation({
      query: ({ id, body }) => ({
        url: `/expense/${id}`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypesValue.EXPENSE],
    }),

    //Delete Expense
    deleteExpense: builder.mutation({
      query: ({ id }) => ({
        url: `/expense/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypesValue.EXPENSE],
    }),

    //get all Expense
    getAllExpense: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/expense", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.EXPENSE],
    }),

    //get all Expense for report
    getAllExpenseForReport: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/expense", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.EXPENSE],
    }),

    //get Singe Expense
    getSingleExpense: builder.query({
      query: ({ id }) => ({
        url: `/expense/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypesValue.EXPENSE],
    }),
  }),
  overrideExisting: true,
});

export const {
  useCreateExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
  useGetAllExpenseQuery,
  useGetSingleExpenseQuery,
  useGetAllExpenseForReportQuery,
} = ExpenseApiServices;
export default ExpenseApiServices;
