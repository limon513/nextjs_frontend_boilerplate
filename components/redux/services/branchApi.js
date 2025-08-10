import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const branchApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //create Branch
    createBranch: builder.mutation({
      query: (data) => ({
        url: "/branch",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.BRANCH],
    }),
    //update Branch
    updateBranch: builder.mutation({
      query: ({ id, ...data }) => ({
        url: ` /branch/${id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.BRANCH],
    }),

    //Delete Branch
    deleteBranch: builder.mutation({
      query: ({ id }) => ({
        url: ` /branch/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [tagTypesValue.BRANCH],
    }),

    //get all Branch
    getAllBranch: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/branch", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.BRANCH],
    }),

    //get Singe Branch
    getSingleBranch: builder.query({
      query: ({ id }) => ({
        url: ` /branch/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypesValue.BRANCH],
    }),
  }),
});

export const {
  useCreateBranchMutation,
  useUpdateBranchMutation,
  useDeleteBranchMutation,
  useGetAllBranchQuery,
  useGetSingleBranchQuery,
} = branchApiServices;
export default branchApiServices;
