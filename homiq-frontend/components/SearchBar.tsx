
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchBar() {
  const router = useRouter();

  const [location, setLocation] = useState("Gurugram, Haryana");
  const [propertyType, setPropertyType] = useState("Luxury Mansion");
  const [minBudget, setMinBudget] = useState("2.5");
  const [maxBudget, setMaxBudget] = useState("5");

  function handleSearch() {
    const params = new URLSearchParams({
      location,
      propertyType,
      minBudget,
      maxBudget,
    });

    router.push(`/properties?${params.toString()}`);
  }

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-4 rounded-card border border-homiq-line bg-white p-4 shadow-card md:flex-row md:items-end">

      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
          Location
        </label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Enter location"
          className="mt-2 w-full rounded-lg border border-homiq-line px-3 py-2 text-sm text-homiq-ink outline-none focus:border-homiq-forest"
        />
      </div>

      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
          Property Type
        </label>
        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
          className="mt-2 w-full rounded-lg border border-homiq-line px-3 py-2 text-sm text-homiq-ink outline-none focus:border-homiq-forest"
        >
          <option value="Luxury Mansion">Luxury Mansion</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Independent House">Independent House</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Plot">Plot</option>
        </select>
      </div>

      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
          Minimum Budget (Cr)
        </label>
        <input
          type="number"
          min="0"
          step="0.1"
          value={minBudget}
          onChange={(e) => setMinBudget(e.target.value)}
          className="mt-2 w-full rounded-lg border border-homiq-line px-3 py-2 text-sm text-homiq-ink outline-none focus:border-homiq-forest"
        />
      </div>

      <div className="flex-1">
        <label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">
          Maximum Budget (Cr)
        </label>
        <input
          type="number"
          min="0"
          step="0.1"
          value={maxBudget}
          onChange={(e) => setMaxBudget(e.target.value)}
          className="mt-2 w-full rounded-lg border border-homiq-line px-3 py-2 text-sm text-homiq-ink outline-none focus:border-homiq-forest"
        />
      </div>

      <button
        type="button"
        onClick={handleSearch}
        className="flex items-center justify-center gap-2 rounded-lg bg-homiq-forest px-6 py-3 text-sm font-semibold text-white transition hover:bg-homiq-forestlight"
      >
        <Search size={16} />
        Search
      </button>
    </div>
  );
}
