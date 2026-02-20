import type { Country } from "@/features/country/types/countryTypes";
import { cn } from "@/lib/utils";

export interface CountryResultListProps {
  countries: Country[];
  onSelect: (country: Country) => void;
  selectedCca2?: string;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  emptyMessage?: string;
  className?: string;
}

export default function CountryResultList({
  countries,
  onSelect,
  selectedCca2,
  isLoading,
  isError,
  errorMessage = "Something went wrong. Please try again.",
  emptyMessage = "No countries found.",
  className = "",
}: CountryResultListProps) {
  const textColor = isError ? "text-red-700" : "text-slate-500";

  return (
    <div
      className={cn(
        `border-t border-slate-100 bg-white/90 px-3 py-3 text-center text-sm sm:px-4 sm:py-4 ${textColor}`,
        className,
      )}
    >
      {isLoading && countries.length === 0 && "Searching…"}
      {isError && errorMessage}
      {!isLoading && !isError && countries.length === 0 && emptyMessage}

      {!isLoading && !isError && countries.length > 0 && (
        <ul
          className={cn(
            "max-h-72 overflow-y-auto border-t border-slate-100 bg-white/90",
            className,
          )}
          role="listbox"
        >
          {countries.map((country) => (
            <li key={country.cca2 ?? country.name.common} role="option">
              <button
                type="button"
                onClick={() => onSelect(country)}
                className={cn(
                  "flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm transition-colors sm:gap-3 sm:px-4 sm:py-3",
                  "hover:bg-slate-50 focus:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-300/70 focus:ring-inset",
                  selectedCca2 === country.cca2 &&
                    "bg-blue-50/70 font-semibold text-slate-900",
                )}
                aria-selected={selectedCca2 === country.cca2}
              >
                <img
                  src={country.flags.svg}
                  alt=""
                  className="h-4 w-7 shrink-0 rounded border border-slate-200/80 object-cover sm:h-5 sm:w-8 sm:rounded-lg"
                />
                <span className="min-w-0 flex-1 truncate text-slate-800">
                  {country.name.common}
                </span>
                {country.name.common !== country.name.official && (
                  <span className="hidden max-w-[42%] truncate text-xs text-slate-500 sm:inline">
                    {country.name.official}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
