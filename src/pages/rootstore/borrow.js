import Link from "next/link";
import { useState } from "react";
import SearchBar from "../../components/rootstore/SearchBar";
import FilterSidebar from "../../components/rootstore/FilterSidebar";


import Layout from "../../components/Layout";
import Footer from "../../components/Footer";

const dummyItems = Array(12).fill({
  name: "Scissors",
  image: "https://www.gymna.be/media/e5/f9/71/1617381214/575945.jpg?ts=1626680062",
  status: "Borrowed",
  category: "Tools",
  lastReturnedAt: "2024-06-01",
  lastBorrowedAt: "2024-06-15",
});

export default function BorrowPage() {
  const [selected, setSelected] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({
    status: "",
    category: "",
    startDate: "",
    endDate: "",
  });

  const toggleSelect = (index) => {
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const filteredItems = dummyItems.filter((item) => {
    const searchMatch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const statusMatch = filters.status ? item.status === filters.status : true;
    const categoryMatch = filters.category
      ? item.category.toLowerCase().includes(filters.category.toLowerCase())
      : true;

    const itemDateStr = item.lastReturnedAt || item.lastBorrowedAt;
    const itemDate = itemDateStr ? new Date(itemDateStr) : null;
    const startDate = filters.startDate ? new Date(filters.startDate) : null;
    const endDate = filters.endDate ? new Date(filters.endDate) : null;

    const dateMatch = itemDate
      ? (!startDate || itemDate >= startDate) && (!endDate || itemDate <= endDate)
      : true;

    return searchMatch && statusMatch && categoryMatch && dateMatch;
  });

  return (
    <>
      <Layout>
      <div className="pt-24 in-h-screen bg-white px-6 py-4">
        <h1 className="text-3xl font-bold mb-2">ROOT STORE</h1>
          <h3 className="text-sm mb-6">
            <span className="font-black text-root-red">BORROW ITEMS</span>
            <span className="font-bold mx-1 text-black">&gt;</span>
            <span className="font-bold text-gray-600">SELECT DATE & TIME</span>
            <span className="font-bold mx-1 text-black">&gt;</span>
            <span className="font-bold text-gray-600">CONFIRM AND SUBMIT</span>
        </h3>

        {showFilter && (
          <FilterSidebar
            onClose={() => setShowFilter(false)}
            filters={filters}
            setFilters={setFilters}
          />
        )}

        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          onFilterClick={() => setShowFilter(true)}
        />
        
      {showFilter && (
        <FilterSidebar
          onClose={() => setShowFilter(false)}
          filters={filters}
          setFilters={setFilters}
        />
      )}

        {/* Grid of cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {filteredItems.map((item, i) => (
          <div
            key={i}
            onClick={() => toggleSelect(i)}
            className={`card w-60 cursor-pointer transition rounded-xl ${
              selected.includes(i) ? 'bg-root-red text-white' : 'bg-[#e5ecf3]'
            }`}
          >
            <figure className="px-8 pt-6">
              <img src={item.image} alt={item.name} className="rounded" />
              </figure>
              <div className="card-body items-center text-center py-4">
                <h2 className={`card-title text-base font-semibold ${
                  selected.includes(i) ? 'text-white' : 'text-black'
                }`}>
                  {item.name}
                </h2>
              </div>
          </div>
        ))}
        </div>
        <div className="flex justify-center mt-10 mb-4">
          <Link href="/rootstore/calendar">
            <button 
              className="bg-root-red text-white shadow-md px-5 py-2 rounded-full flex items-center gap-2 border border-gray-200">
                <span className="font-bold tracking-wide">Next</span>
            </button>
          </Link>
          
        </div>
      </div>
      </Layout>
      <Footer />
    </>
  );
}
