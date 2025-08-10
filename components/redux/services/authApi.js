import { tagTypesValue } from "../tagTypes";
import baseApi from "./baseApi";

const authApiServices = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    //User Login
    userLogin: builder.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),
    //Verify Otp
    veryfyUser: builder.mutation({
      query: (data) => ({
        url: "/verify-login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //Logout Api
    logOutUser: builder.mutation({
      query: (data) => ({
        url: "/logout",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //refresh Token
    refreshToken: builder.mutation({
      query: (data) => ({
        url: "/refresh-token",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //forget Password
    forgetPassword: builder.mutation({
      query: (data) => ({
        url: "/forget-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //reset Password
    resetPassword: builder.mutation({
      query: (data) => ({
        url: "/reset-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //change Password
    changePassword: builder.mutation({
      query: (data) => ({
        url: "/change-password",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [tagTypesValue.AUTH],
    }),

    //Get My Profile
    getMe: builder.query({
      query: (query) => ({
        url: "/profile",
        method: "GET",
      }),
      providesTags: [tagTypesValue.AUTH],
    }),
  }),
});

export const {
  useUserLoginMutation,
  useVeryfyUserMutation,
  useLogOutUserMutation,
  useRefreshTokenMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useGetMeQuery,
} = authApiServices;
export default authApiServices;
