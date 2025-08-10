import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const expenseApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //create Expense type
    createExpenseType: builder.mutation({
      query: (data) => ({
        url: "/expense-type",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.EXPENSE_TYPE],
    }),
    //update Expense type
    updateExpenseType: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/expense-type/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.EXPENSE_TYPE],
    }),

    //Delete Expense type
    deleteExpenseType: builder.mutation({
      query: ({ id }) => ({
        url: `/expense-type/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypesValue.EXPENSE_TYPE],
    }),

    // get all Expense type
    getAllExpenseType: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/expense-type", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.EXPENSE_TYPE],
    }),

    //get Singe Expense type
    getSingleExpenseType: builder.query({
      query: ({ id }) => ({
        url: `/expense-type/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypesValue.EXPENSE_TYPE],
    }),
  }),
});

export const {
  useCreateExpenseTypeMutation,
  useUpdateExpenseTypeMutation,
  useDeleteExpenseTypeMutation,
  useGetAllExpenseTypeQuery,
  useGetSingleExpenseTypeQuery,
} = expenseApiServices;
export default expenseApiServices;
