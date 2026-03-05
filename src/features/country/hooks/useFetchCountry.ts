import { useDebounce } from "@/hooks";
import { fetchCountries } from "@/services/country";
import { useQuery } from "@tanstack/react-query";

export const useFetchCountry = (search: string) => {
    const debouncedSearch = useDebounce(search.trim(), 500);

    return useQuery({
        queryKey: ["countries", debouncedSearch],
        queryFn: () => fetchCountries(debouncedSearch),
        enabled: debouncedSearch.length >= 2,
        staleTime: 10 * 60 * 1000, // this allow to cache the result for 10 minutes, so if the user search for the same country again within 10 minutes, it will return the cached result instead of making a new request.
    });
};
