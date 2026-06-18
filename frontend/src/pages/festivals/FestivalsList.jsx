// src/components/FestivalList.jsx
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import axios from "axios";
import { API_BASE_URL } from "../../config/api";

export default function FestivalsList() {
  const [festivals, setFestivals] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const perPage = 3; // show 3 cards per page

  // Get the current page from the URL search params, defaulting to 1
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/festivals`)
      .then((res) => setFestivals(res.data))
      .catch((err) => console.error("Error fetching festivals:", err));
  }, []);

  // Pagination logic remains the same
  const totalPages = Math.ceil(festivals.length / perPage);
  const startIndex = (currentPage - 1) * perPage;
  const currentFestivals = festivals.slice(startIndex, startIndex + perPage);

  // Function to update the page number in the URL
  const handlePageChange = (page) => {
    setSearchParams({ page: page });
    // This will automatically re-render the component with the new currentPage
  };

  return (
    <div className="px-8 lg:px-16 py-12 text-center">
      <h1 className="text-4xl font-bold text-primary mb-12">Festivals of India</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {currentFestivals.map((festival) => (
          <Link
            key={festival._id}
            to={`/festivals/${festival.slug}?page=${currentPage}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white text-left shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="overflow-hidden">
              <img
                src={festival.media}
                alt={festival.name}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h2 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">{festival.name}</h2>
              <p className="text-gray-600 mb-4 flex-1">{festival.description.substring(0, 100)}...</p>
              <span className="inline-flex items-center gap-1 text-accent font-semibold self-start">
                Learn More
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-center gap-6 mt-10">
        <button
          onClick={() => handlePageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-primary text-white rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-lg font-semibold">
          {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => handlePageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-primary text-white rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
