import axios, { type AxiosInstance } from "axios";

const axiosClient: AxiosInstance = axios.create({
  baseURL: "https://restcountries.com/v3.1",
  timeout: 5000,
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response.status === 402) {
      return Promise.reject(
        new Error("API rate limit exceeded. Please try again later."),
      );
    }
  },
);

export default axiosClient;
