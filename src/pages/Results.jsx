import React, { useEffect, useState } from 'react';
import { useLocation, NavLink, useNavigate } from 'react-router';
import axios from 'axios';

const Results = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [queryInput, setQueryInput] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const location = useLocation();
  const navigate = useNavigate();

  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q');

  useEffect(() => {
    if (!query) return;
    setQueryInput(query);
    const fetchResults = async () => {
      setLoading(true);
      try {
        const response = await axios.get('https://google-search74.p.rapidapi.com/', {
          params: {
            query,
            limit: 100,
            related_keywords: true,
          },
          headers: {
            'x-rapidapi-host': import.meta.env.VITE_RAPIDAPI_HOST,
            'x-rapidapi-key': import.meta.env.VITE_RAPIDAPI_KEY,
          },
        });
        setResults(response.data.results);
        setCurrentPage(1); // Reset to first page on new search
      } catch (error) {
        console.error('Search error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (queryInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(queryInput.trim())}`);
    }
  };

  const paginatedResults = results.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <>
      {/* Header Section */}
      <header className="w-full flex justify-evenly items-center py-4">
        <NavLink to="/">
          <img src="image.png" alt="google logo" className="w-20" />
        </NavLink>

        {/* Search Form */}
        <form
          onSubmit={handleSearchSubmit}
          className="relative flex items-center border border-gray-300 rounded-3xl bg-white hover:shadow-md focus-within:ring-2 focus-within:ring-gray-200 md:w-[60%] p-2 px-4"
        >
          <i onClick={handleSearchSubmit} className="fa-solid fa-magnifying-glass text-gray-400 text-sm md:text-md mr-3 cursor-pointer" />
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Search Google"
            className="flex-grow focus:outline-none text-sm md:text-base"
          />
          <span className="flex items-center gap-3 ml-3">
            <i className="fa-solid fa-microphone text-gray-700 text-sm md:text-md cursor-pointer" />
            <i className="fa-solid fa-camera-retro text-gray-700 text-sm md:text-md cursor-pointer" />
          </span>
        </form>

        {/* Nav Icons */}
        {/* <nav className="flex justify-end gap-1">
          {['fa-flask', 'fa-bars', 'fa-user'].map((icon, index) => (
            <NavLink
              key={index}
              className="tracking-tighter text-gray-700 rounded lg:text-md md:text-sm text-xs cursor-pointer hover:bg-gray-100 py-1 px-3"
            >
              <i className={`fa-solid ${icon}`}></i>
            </NavLink>
          ))}
        </nav> */}
      </header>

      {/* Results Section */}
      <section className="w-full md:max-w-[80%] mx-auto mt-6">
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : results.length === 0 ? (
          <p className="text-center text-gray-500">No results found.</p>
        ) : (
          <>
            {/* Table Layout */}
            <table className="w-full border-collapse">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left p-3 border-b">Title</th>
                  <th className="text-left p-3 border-b">URL</th>
                  <th className="text-left p-3 border-b">Description</th>
                </tr>
              </thead>
              <tbody>
                {paginatedResults.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-3 border-b text-blue-600 font-medium">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {item.title}
                      </a>
                    </td>
                    <td className="p-3 border-b text-sm text-gray-500">{item.url}</td>
                    <td className="p-3 border-b text-gray-700">{item.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination Controls */}
            <div className="flex justify-between items-center mt-6">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage} of {Math.ceil(results.length / itemsPerPage)}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, Math.ceil(results.length / itemsPerPage))
                  )
                }
                disabled={currentPage === Math.ceil(results.length / itemsPerPage)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>
    </>
  );
};

export default Results;
