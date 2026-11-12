
"use client";

import { useMemo, useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import propertiesData from "@/data/properties.json";

type Property = {
  id: number;
  locality: string;
  city: string;
  area: number;
  beds: number;
  bathrooms: number;
  balconies: number;
  furnishing: string;
  rent: number;
  title: string;
};

const properties = propertiesData as Property[];

const PROPERTIES_PER_PAGE = 10;

export default function PropertiesPage() {
  // Filter states
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [locality, setLocality] = useState("All");
  const [bhk, setBhk] = useState("All");
  const [furnishing, setFurnishing] = useState("All");
  const [minRent, setMinRent] = useState("");
  const [maxRent, setMaxRent] = useState("");
  const [minArea, setMinArea] = useState("");
  const [sort, setSort] = useState("default");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique cities
  const cities = useMemo(
    () => [...new Set(properties.map((p) => p.city))].sort(),
    []
  );

  // Get localities belonging to the selected city
  const localities = useMemo(
    () =>
      [
        ...new Set(
          properties
            .filter((p) => city === "All" || p.city === city)
            .map((p) => p.locality)
        ),
      ].sort(),
    [city]
  );

  // Filter and sort properties
  const filteredProperties = useMemo(() => {
    let result = properties.filter((p) => {
      const locationMatch =
        p.locality.toLowerCase().includes(search.toLowerCase()) ||
        p.city.toLowerCase().includes(search.toLowerCase());

      const cityMatch = city === "All" || p.city === city;

      const localityMatch =
        locality === "All" || p.locality === locality;

      const bhkMatch =
        bhk === "All" || p.beds === Number(bhk);

      const furnishingMatch =
        furnishing === "All" || p.furnishing === furnishing;

      const minRentMatch =
        minRent === "" || p.rent >= Number(minRent);

      const maxRentMatch =
        maxRent === "" || p.rent <= Number(maxRent);

      const areaMatch =
        minArea === "" || p.area >= Number(minArea);

      return (
        locationMatch &&
        cityMatch &&
        localityMatch &&
        bhkMatch &&
        furnishingMatch &&
        minRentMatch &&
        maxRentMatch &&
        areaMatch
      );
    });

    // Sorting
    if (sort === "low") {
      result.sort((a, b) => a.rent - b.rent);
    } else if (sort === "high") {
      result.sort((a, b) => b.rent - a.rent);
    } else if (sort === "area") {
      result.sort((a, b) => b.area - a.area);
    }

    return result;
  }, [
    search,
    city,
    locality,
    bhk,
    furnishing,
    minRent,
    maxRent,
    minArea,
    sort,
  ]);

  // Reset pagination when filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    city,
    locality,
    bhk,
    furnishing,
    minRent,
    maxRent,
    minArea,
    sort,
  ]);

  // Pagination calculations
  const totalPages = Math.ceil(
    filteredProperties.length / PROPERTIES_PER_PAGE
  );

  const startIndex = (currentPage - 1) * PROPERTIES_PER_PAGE;

  const displayedProperties = filteredProperties.slice(
    startIndex,
    startIndex + PROPERTIES_PER_PAGE
  );

  // Show nearby page numbers only
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  ).filter(
    (page) =>
      page === 1 ||
      page === totalPages ||
      Math.abs(page - currentPage) <= 2
  );

  // Clear all filters
  const resetFilters = () => {
    setSearch("");
    setCity("All");
    setLocality("All");
    setBhk("All");
    setFurnishing("All");
    setMinRent("");
    setMaxRent("");
    setMinArea("");
    setSort("default");
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">

      {/* Filters */}
      <div className="mt-5 rounded-card border border-homiq-line bg-white p-5 shadow-card">

        <div className="mb-4 flex items-center gap-2 font-semibold text-homiq-ink">
          <SlidersHorizontal size={18} />
          Property Filters
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {/* City */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              City
            </label>

            <select
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setLocality("All");
              }}
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            >
              <option value="All">All Cities</option>

              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Locality */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Locality
            </label>

            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            >
              <option value="All">All Localities</option>

              {localities.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {/* BHK */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Bedrooms
            </label>

            <select
              value={bhk}
              onChange={(e) => setBhk(e.target.value)}
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            >
              <option value="All">Any BHK</option>

              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} BHK
                </option>
              ))}
            </select>
          </div>

          {/* Furnishing */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Furnishing
            </label>

            <select
              value={furnishing}
              onChange={(e) => setFurnishing(e.target.value)}
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            >
              <option value="All">Any</option>
              <option value="Furnished">Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>

          {/* Minimum Area */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Minimum Area (sq. ft.)
            </label>

            <input
              type="number"
              min="0"
              value={minArea}
              onChange={(e) => setMinArea(e.target.value)}
              placeholder="e.g. 1000"
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            />
          </div>

          {/* Maximum Rent */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Maximum Monthly Rent (₹)
            </label>

            <input
              type="number"
              min="0"
              value={maxRent}
              onChange={(e) => setMaxRent(e.target.value)}
              placeholder="e.g. 50000"
              className="w-full rounded-lg border border-homiq-line p-2.5 text-sm"
            />
          </div>

        </div>

        {/* Clear Filters */}
        <button
          onClick={resetFilters}
          className="mt-5 text-sm font-semibold text-homiq-forest hover:underline"
        >
          Clear all filters
        </button>

      </div>

      {/* Results Header */}
      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

        <div>
          <h1 className="font-display text-xl font-semibold text-homiq-ink">
            {filteredProperties.length} rental properties found
          </h1>

          {filteredProperties.length > 0 && (
            <p className="mt-1 text-sm text-homiq-muted">
              Showing {startIndex + 1}–
              {Math.min(
                startIndex + PROPERTIES_PER_PAGE,
                filteredProperties.length
              )}{" "}
              of {filteredProperties.length} properties
            </p>
          )}
        </div>

        {/* Sorting */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-lg border border-homiq-line bg-white px-3 py-2 text-sm"
        >
          <option value="default">Sort: Default</option>
          <option value="low">Rent: Low to High</option>
          <option value="high">Rent: High to Low</option>
          <option value="area">Area: Largest First</option>
        </select>

      </div>

      {/* Property Listings */}
      {filteredProperties.length === 0 ? (

        <div className="mt-10 rounded-xl border border-homiq-line p-10 text-center">

          <h2 className="text-lg font-semibold text-homiq-ink">
            No properties found
          </h2>

          <p className="mt-2 text-sm text-homiq-muted">
            Try changing your search or filters.
          </p>

          <button
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-homiq-forest px-5 py-2 text-sm text-white"
          >
            Reset Filters
          </button>

        </div>

      ) : (

        <>
          {/* Property Cards */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {displayedProperties.map((property) => (

              <div
                key={property.id}
                className="rounded-xl border border-homiq-line bg-white p-5 shadow-card transition hover:shadow-lg"
              >

                <div className="flex items-start justify-between gap-2">

                  <div>
                    <h2 className="font-semibold text-homiq-ink">
                      {property.title}
                    </h2>

                    <p className="mt-1 text-sm text-homiq-muted">
                      {property.locality}, {property.city}
                    </p>
                  </div>

                  <span className="rounded-full bg-homiq-forest/10 px-3 py-1 text-xs font-medium text-homiq-forest">
                    {property.beds} BHK
                  </span>

                </div>

                {/* Rent */}
                <div className="mt-5">
                  <p className="text-xl font-bold text-homiq-forest">
                    ₹{property.rent.toLocaleString("en-IN")}

                    <span className="text-sm font-normal text-homiq-muted">
                      {" "}/ month
                    </span>
                  </p>
                </div>

                {/* Property Details */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-homiq-line pt-4 text-sm">

                  <p className="text-homiq-muted">
                    Area:{" "}
                    <span className="font-semibold text-homiq-ink">
                      {property.area} sqft
                    </span>
                  </p>

                  <p className="text-homiq-muted">
                    Baths:{" "}
                    <span className="font-semibold text-homiq-ink">
                      {property.bathrooms}
                    </span>
                  </p>

                  <p className="text-homiq-muted">
                    Balconies:{" "}
                    <span className="font-semibold text-homiq-ink">
                      {property.balconies}
                    </span>
                  </p>

                  <p className="text-homiq-muted">
                    {property.furnishing}
                  </p>

                </div>

              </div>

            ))}

          </div>

          {/* Pagination */}
          {totalPages > 1 && (

            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">

              {/* Previous */}
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.max(1, prev - 1))
                }
                disabled={currentPage === 1}
                className="rounded-lg border border-homiq-line px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {/* Page Numbers */}
              {pageNumbers.map((page, index) => (

                <span key={page} className="contents">

                  {/* Ellipsis */}
                  {index > 0 &&
                    page - pageNumbers[index - 1] > 1 && (
                      <span className="px-1 text-homiq-muted">
                        ...
                      </span>
                    )}

                  <button
                    onClick={() => setCurrentPage(page)}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`rounded-lg px-4 py-2 text-sm font-medium ${
                      currentPage === page
                        ? "bg-homiq-forest text-white"
                        : "border border-homiq-line bg-white text-homiq-ink hover:bg-gray-100"
                    }`}
                  >
                    {page}
                  </button>

                </span>

              ))}

              {/* Next */}
              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(totalPages, prev + 1)
                  )
                }
                disabled={currentPage === totalPages}
                className="rounded-lg border border-homiq-line px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>

          )}

        </>

      )}

    </div>
  );
}
