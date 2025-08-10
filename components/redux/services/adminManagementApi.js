import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const adminManagement = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //User Login
    createAdmin: builder.mutation({
      query: (data) => ({
        url: "/sr/create-admin",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.ADMIN],
    }),
    //assign Admin
    assignAdmin: builder.mutation({
      query: (data) => ({
        url: "/sr/assign-admin-branch",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.ADMIN],
    }),

    //un assign Admin branch
    unAssignAdmin: builder.mutation({
      query: (data) => ({
        url: "/sr/unassign-admin-branch",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.ADMIN],
    }),

    //Add or remove owner
    addOrRemoveOwenerShip: builder.mutation({
      query: (data) => ({
        url: "/sr/assign-owner",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.OWENER, tagTypesValue.ADMIN],
    }),

    //de Active Admin
    deActiveAdmin: builder.mutation({
      query: (data) => ({
        url: "/sr/deactive-admin",
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.ADMIN],
    }),

    //delete Admin
    deleteAdmin: builder.mutation({
      query: (data) => ({
        url: "/sr/delete-admin",
        method: "DELETE",
      }),
      invalidatesTags: [tagTypesValue.ADMIN],
    }),

    //get all Admin
    getAllAdmin: builder.query({
      query: (query) => {
        const url = quearyUrlGenerator("/sr/admins", query);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.ADMIN],
    }),

    //get all faka Admin
    getAllUnAssignedAdmin: builder.query({
      query: (query) => ({
        url: "/sr/unassigned-admins",
        method: "GET",
      }),
      providesTags: [tagTypesValue.ADMIN],
    }),

    //get all branch
    getAllBranchAdmins: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/sr/branch-admins", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.ADMIN],
    }),

    //get Singe admin based Branch
    getSingleAdminBasedBranch: builder.query({
      query: ({ id }) => ({
        url: `/sr/get-a-admin/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypesValue.ADMIN],
    }),
  }),
});

export const {
  useCreateAdminMutation,
  useAssignAdminMutation,
  useUnAssignAdminMutation,
  useDeActiveAdminMutation,
  useAddOrRemoveOwenerShipMutation,
  useGetSingleAdminBasedBranchQuery,
  useDeleteAdminMutation,
  useGetAllAdminQuery,
  useGetAllUnAssignedAdminQuery,
  useGetAllBranchAdminsQuery,
} = adminManagement;
export default adminManagement;
