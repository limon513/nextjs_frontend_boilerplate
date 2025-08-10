import { enviromentVerible } from "@/components/config/envConfig";
import Cookies from "js-cookie";
import {
  setUser,
  removeUser,
} from "@/components/redux/Features/authentication";
import { store } from "@/components/redux/store";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";

// ✅ interceptor-free axios instance for refresh
const refreshInstance = axios.create({
  baseURL: enviromentVerible.backendUrl,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
  timeout: 10000,
});

// ✅ main axios instance with interceptors
const instance = axios.create({
  baseURL: enviromentVerible.backendUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

instance.interceptors.request.use(
  function (config) {
    const accessToken = store.getState()?.auth?.token;
    if (accessToken) {
      config.headers["x-access-token"] = accessToken;
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

instance.interceptors.response.use(
  function (response) {
    return response;
  },
  async function (error) {
    const config = error?.config;
    // prevent infinite loop
    if (error?.response?.status === 403 && !config.sent) {
      config.sent = true;

      try {
        const response = await getNewAccessToken();

        const accessToken = response?.data;

        const decoded = jwtDecode(accessToken);
        const user = {
          email: decoded?.email,
          phone: decoded?.phone,
          branchId: decoded?.branch || null,
          role: decoded?.role,
          uid: decoded?.uid || null,
          iat: decoded?.iat,
        };

        store.dispatch(
          setUser({
            user,
            token: accessToken,
          })
        );

        config.headers["x-access-token"] = accessToken;

        return await instance(config);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export { instance };
const getNewAccessToken = async () => {
  try {
    const res = await refreshInstance.post("/refresh-token");
    return res?.data;
  } catch (error) {
    if (error?.response?.data?.message === "jwt expired") {
      toast.error("Session Expire");
      store.dispatch(removeUser());
      window.location.href = "/";
    }
  }
};
