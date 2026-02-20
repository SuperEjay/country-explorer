export interface CountryName {
  common: string;
  official: string;
}

export interface CountryCurrency {
  symbol: string;
  name: string;
}

export interface CountryFlags {
  png: string;
  svg: string;
  alt?: string;
}
export interface CountryCoatOfArms {
  png: string;
  svg: string;
}

export interface CountryCar {
  signs: string[];
  side: "left" | "right";
}

export interface Country {
  name: CountryName;
  currencies: Record<string, CountryCurrency>;
  flags: CountryFlags;
  coatOfArms?: CountryCoatOfArms;
  car?: CountryCar;
  cca2?: string;
}
