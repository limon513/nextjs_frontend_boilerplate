import { instance as axiosInstance } from "./axiosInstance";

export const axiosBaseQuery = ({ baseUrl } = { baseUrl: "" }) => {
  return async ({ url, method, body, params, headers = {}, contentType }) => {
    const isFormData = body instanceof FormData;

    //Conditional Headers
    const finalHeaders = isFormData
      ? {
          "Content-Type": "multipart/form-data",
          ...headers,
        }
      : {
          "Content-Type": contentType || "application/json",
          ...headers,
        };

    try {
      const result = await axiosInstance({
        url: baseUrl + url,
        method,
        data: body,
        params,
        headers: finalHeaders,
      });
      return {
        data: result?.data,
      };
    } catch (err) {
      return {
        error: {
          status: err.response?.status,
          data: err.response?.data || err.message,
        },
      };
    }
  };
};
