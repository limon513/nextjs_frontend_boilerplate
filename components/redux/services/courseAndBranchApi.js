import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import baseApi from "./baseApi";
import { tagTypesValue } from "../tagTypes";

const courseAndBranchServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //get Achive Courses
    getAllAchivesCourses: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/external/achieveCourse", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.ACHIVE_ALL_COURSES],
    }),

    //get All Branch
    getAllCourseBranch: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator(
          "/external/availableBranch",
          queryParams
        );
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.BRANCH],
    }),

    //get All Branch Course
    getAllBranchCourse: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/external/availableBatch", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.BRANCH_COURSE],
    }),

    //Payment Process Api
    paymentProcessApi: builder.mutation({
      query: (data) => ({
        url: "/external/init-enroll",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.ENROLL_PAYMENT],
    }),
  }),
});

export const {
  useGetAllAchivesCoursesQuery,
  useGetAllCourseBranchQuery,
  useGetAllBranchCourseQuery,
  usePaymentProcessApiMutation,
} = courseAndBranchServices;
export default courseAndBranchServices;
