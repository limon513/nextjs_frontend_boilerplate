import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const CollectionApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //get all Expense
    getAllCollections: builder.query(
      {
        query: (queryParams) => {
          const url = quearyUrlGenerator("/collection", queryParams);
          return {
            url,
            method: "GET",
          };
        },
        providesTags: [tagTypesValue.COLLECTION],
      },
      {
        overrideExisting: true,
      }
    ),

    //get Singe Collection
    getSingleCollection: builder.query(
      {
        query: ({ id }) => ({
          url: `/collection/${id}`,
          method: "GET",
        }),
        providesTags: [tagTypesValue.COLLECTION, tagTypesValue.EXPENSE],
      },
      {
        overrideExisting: true,
      }
    ),

    downloadCollectionReport: builder.mutation({
      query: (queryParams) => {
        const url = quearyUrlGenerator(
          "/collection/download-report",
          queryParams
        );
        return {
          url,
          method: "GET",
          // no body for GET
        };
      },
      // optionally invalidate tags or provide tags if needed
      invalidatesTags: [tagTypesValue.COLLECTION],
    }),

    //get collection report
    getAllReportCollections: builder.query(
      {
        query: (queryParams) => {
          const url = quearyUrlGenerator("/collection", queryParams);
          return {
            url,
            method: "GET",
          };
        },
        providesTags: [tagTypesValue.COLLECTION, tagTypesValue.EXPENSE],
      },
      {
        overrideExisting: true,
      }
    ),
  }),
});

export const {
  useGetAllCollectionsQuery,
  useGetSingleCollectionQuery,
  useGetAllReportCollectionsQuery,
  useDownloadCollectionReportMutation,
} = CollectionApiServices;
export default CollectionApiServices;
