import { Suspense } from "react";
import { CountrySearch } from "@/features";

export default function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CountrySearch />
    </Suspense>
  );
}
