import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { useState } from "react";
import { useFetchCountry } from "../hooks";
import CountryResultList from "./country-result-list";
import type { Country } from "../types/countryTypes";
import { CountryDetail } from "./country-detail";

export default function CountrySearch() {
  const [searchCountry, setSearchCountry] = useState<string>("");
  const [showResults, setShowResults] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const {
    data: countries = [],
    isLoading,
    isError,
  } = useFetchCountry(searchCountry);

  const handleSelect = (country: Country) => {
    setSelectedCountry(country);
    setSearchCountry(country.name.common);
    setShowResults(false);
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-4 py-6 sm:py-10">
      <div className="w-full max-w-3xl space-y-6 sm:space-y-8">
        <header className="mt-4 text-center sm:mt-8">
          <h1 className="text-3xl font-bold uppercase leading-tight sm:text-5xl">
            Country Explorer
          </h1>
          <p className="mt-2 text-base sm:text-lg">
            Explore countries around the world
          </p>
        </header>

        <div className="overflow-hidden rounded-xl border border-white/60 bg-white/80 shadow-md backdrop-blur-sm">
          <div className="relative w-full">
            <div className="flex w-full items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 px-3 py-2.5 sm:px-4 sm:py-3">
              <Search className="size-5 shrink-0 text-slate-500" aria-hidden />
              <Input
                type="text"
                placeholder="Search country by name"
                className={cn(
                  "h-6 flex-1 border-0 bg-transparent p-0 leading-6 shadow-none",
                  "text-sm text-slate-800 placeholder:text-slate-400 focus-visible:ring-0 sm:text-base",
                )}
                onChange={(e) => {
                  const value = e.target.value;
                  setSearchCountry(value);
                  setShowResults(value.trim().length >= 2);
                }}
                onFocus={() =>
                  searchCountry.trim().length >= 2 && setShowResults(true)
                }
              />
            </div>

            {showResults && (
              <CountryResultList
                countries={countries}
                isLoading={isLoading}
                isError={isError}
                onSelect={handleSelect}
                selectedCca2={selectedCountry?.cca2}
              />
            )}
          </div>
        </div>

        {selectedCountry && (
          <CountryDetail
            country={selectedCountry}
            className="animate-in fade-in zoom-in-95 duration-300"
          />
        )}
      </div>
    </div>
  );
}
