import { AdjustmentsHorizontalIcon, MagnifyingGlassIcon } from '@heroicons/react/24/solid';

export default function SearchBar({ value, onChange, onFilterClick }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      {/* Search Input with Icon */}
      <div className="relative flex-grow">
        <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 transform -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search for items..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-12 pl-12 pr-4 text-base rounded-full shadow border border-gray-300 focus:outline-none"
        />
      </div>

      {/* Filter Button */}
      <button
        onClick={onFilterClick}
        className="h-12 bg-root-red text-white shadow-md px-5 rounded-full flex items-center gap-2 border border-gray-200"
      >
        <span className="font-bold tracking-wide">Filter</span>
        <AdjustmentsHorizontalIcon className="w-5 h-5 text-white" />
      </button>
    </div>
  );
}