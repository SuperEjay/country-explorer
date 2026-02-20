import axiosClient from "@/lib/axios";

export const fetchCountries = async (search: string) => {
  const { data } = await axiosClient.get(`/name/${encodeURIComponent(search)}`);

  return data;
};
