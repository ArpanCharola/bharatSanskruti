import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapPin, CalendarDays, ArrowRight } from "lucide-react";
import { API_BASE_URL } from "../../config/api";

export default function HeritagesList() {
  const [heritages, setHeritages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const perPage = 3;

  // Get page from URL, ensuring it's always a valid number
  const getPageFromUrl = () => {
    const pageParam = searchParams.get("page");
    const pageNum = parseInt(pageParam || "1", 10);
    return isNaN(pageNum) || pageNum < 1 ? 1 : pageNum;
  };

  const [page, setPage] = useState(getPageFromUrl);

  // Fetch heritages once
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/heritages`);
        const data = await res.json();
        setHeritages(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error("❌ Error fetching heritages:", e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // Sync page state with URL changes (browser back/forward, direct URL access)
  useEffect(() => {
    const urlPage = getPageFromUrl();
    if (urlPage !== page) {
      setPage(urlPage);
    }
  }, [searchParams, page]);

  // Validate and adjust page when heritages data changes
  useEffect(() => {
    if (heritages.length > 0) {
      const totalPages = Math.max(1, Math.ceil(heritages.length / perPage));
      const currentUrlPage = getPageFromUrl();
      
      // If current page is beyond available pages, redirect to last page
      if (currentUrlPage > totalPages) {
        const validPage = totalPages;
        setPage(validPage);
        setSearchParams({ page: validPage.toString() }, { replace: true });
      } else if (currentUrlPage !== page) {
        // Ensure page state matches URL
        setPage(currentUrlPage);
      }
    }
  }, [heritages, setSearchParams, page]);

  const totalPages = Math.max(1, Math.ceil(heritages.length / perPage));
  const start = (page - 1) * perPage;
  const current = heritages.slice(start, start + perPage);

  // Update URL when page changes (preserve history for back button)
  const goToPage = (newPage) => {
    const validPage = Math.max(1, Math.min(totalPages, newPage));
    setPage(validPage);
    setSearchParams({ page: validPage.toString() });
  };

  if (loading) return <p className="text-center py-10">Loading heritages…</p>;

  if (heritages.length === 0) {
    return (
      <div className="px-8 lg:px-16 py-12 text-center">
        <h1 className="text-4xl font-bold text-primary mb-4">Indian Heritage Sites</h1>
        <p className="text-gray-600">
          No heritages yet. Seed with <code>POST /api/heritages/seed</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="px-8 lg:px-16 py-12 text-center">
      <h1 className="text-4xl font-bold text-primary mb-12">Indian Heritage Sites</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
        {current.map((h) => (
          <Link
            key={h._id}
            to={`/heritages/${h.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="overflow-hidden">
              <img
                src={h.media || "/placeholder-heritage.jpg"}
                alt={h.name}
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                onError={(e) => (e.currentTarget.src = "/placeholder-heritage.jpg")}
              />
            </div>
            <div className="p-6 text-left flex flex-col flex-1">
              <h2 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">{h.name}</h2>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-600 mb-3">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-accent shrink-0" />
                  {h.city}{h.stateOrUT ? `, ${h.stateOrUT}` : ""}
                </span>
                {h.builtIn && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={15} className="text-accent shrink-0" />
                    {h.builtIn}
                  </span>
                )}
              </div>
              <p className="text-gray-700 mb-4 flex-1">{(h.description || "").split("\n")[0]}</p>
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
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          className="px-4 py-2 bg-primary text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          ◀ Prev
        </button>
        <span className="text-lg font-semibold">{page} of {totalPages}</span>
        <button
          onClick={() => goToPage(page + 1)}
          disabled={page === totalPages}
          className="px-4 py-2 bg-primary text-white rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next ▶
        </button>
      </div>
    </div>
  );
}
