export default function FilterSidebar({ onClose, filters, setFilters }) {
  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-lg p-4 z-50">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Filters</h3>
        <button onClick={onClose} className="text-gray-500 text-xl">×</button>
      </div>

      {/* Availability Filter */}
      <div className="mb-4">
        <label className="block font-medium mb-1">Availability</label>
        <select
          className="select select-bordered w-full"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All</option>
          <option value="Returned">Returned</option>
          <option value="Borrowed">Borrowed</option>
          <option value="No History">No History</option>
        </select>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <label className="block font-medium mb-1">Category</label>
        <select
          className="select select-bordered w-full"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option value="">All</option>
          <option value="Stationery">Stationery</option>
          <option value="Craft supplies">Craft supplies</option>
          <option value="Cleaning supplies">Cleaning supplies</option>
          <option value="Wearables">Wearables</option>
        </select>
      </div>

      {/* Date Range Filter */}
      <label className="block mb-2 font-semibold">Date Range</label>
      <div className="flex gap-2 mb-4">
        <div className="flex flex-col w-full">
          <label className="text-sm font-medium mb-1 text-gray-700">Start Date</label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={filters.startDate}
            max={filters.endDate}
            onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
          />
        </div>
        <div className="flex flex-col w-full">
          <label className="text-sm font-medium mb-1 text-gray-700">End Date</label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={filters.endDate}
            min={filters.startDate}
            onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
