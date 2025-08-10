import { quearyUrlGenerator } from "@/components/utlis/queryParamsGenerator";
import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const ActivityLogService = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getActivityLogs: builder.query({
      query: (queryParams) => {
        const url = quearyUrlGenerator("/external/activity-log", queryParams);
        return {
          url,
          method: "GET",
        };
      },
      providesTags: [tagTypesValue.ACTIVITY],
    }),
  }),
});

export const { useGetActivityLogsQuery } = ActivityLogService;

export default ActivityLogService;
