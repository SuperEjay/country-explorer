import type { Country } from "../types/countryTypes";

interface CountryDetailProps {
  country: Country;
  className?: string;
}

function formatCurrencies(country: Country): string {
  const entries = Object.entries(country.currencies);
  if (entries.length === 0) return "—";
  return entries
    .map(([, c]) => (c.symbol ? `${c.name} (${c.symbol})` : c.name))
    .join(", ");
}

function drivingSide(country: Country): string {
  const side = country.car?.side;
  if (side === undefined || side === null) return "—";
  return side === "left" ? "Left" : "Right";
}

export function CountryDetail({ country, className = "" }: CountryDetailProps) {
  return (
    <section className={className} aria-labelledby="country-detail-heading">
      <h2 id="country-detail-heading" className="sr-only">
        Country details
      </h2>
      <div className="panel grid gap-5 rounded-2xl p-4 sm:grid-cols-2 sm:gap-8 sm:p-7">
        <div className="space-y-4 sm:space-y-5">
          <div className="pb-2">
            <p className="panel-label">Selected Country</p>
            <h3 className="mt-2 break-words text-xl text-slate-900 sm:text-[2rem]">
              {country.name.common}
            </h3>
          </div>
          <div>
            <h3 className="panel-label">Official name</h3>
            <p className="mt-2 break-words text-base font-semibold text-slate-800">
              {country.name.official}
            </p>
          </div>
          <div>
            <h3 className="panel-label">Currency</h3>
            <p className="mt-2 text-base text-slate-700">
              {formatCurrencies(country)}
            </p>
          </div>
          <div>
            <h3 className="panel-label">Driving side</h3>
            <p className="mt-2 text-base text-slate-700">
              {drivingSide(country)}
            </p>
          </div>
        </div>
        <div className="space-y-4 sm:space-y-5">
          <div>
            <h3 className="panel-label">Flag</h3>
            <div className="mt-2 rounded-xl border border-slate-200/80 bg-white/85 p-4">
              <img
                src={country.flags.svg}
                alt={country.flags.alt ?? `Flag of ${country.name.common}`}
                className="h-16 w-auto max-w-full rounded-md border border-slate-200 object-contain sm:h-24"
              />
            </div>
          </div>
          {(country.coatOfArms?.svg ?? country.coatOfArms?.png) && (
            <div>
              <h3 className="panel-label">Coat of arms</h3>
              <div className="mt-2 rounded-xl border border-slate-200/80 bg-white/85 p-4">
                <img
                  src={country.coatOfArms.svg ?? country.coatOfArms.png}
                  alt={`Coat of arms of ${country.name.common}`}
                  className="h-16 w-auto max-w-full object-contain sm:h-24"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
